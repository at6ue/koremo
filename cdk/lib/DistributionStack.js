// @ts-check

const { Stack, Duration } = require("aws-cdk-lib");
const {
  Certificate,
  CertificateValidation,
} = require("aws-cdk-lib/aws-certificatemanager");
const {
  Distribution,
  AllowedMethods,
  CachedMethods,
  CachePolicy,
  ViewerProtocolPolicy,
  PriceClass,
  Function,
  FunctionCode,
  FunctionEventType,
  S3OriginAccessControl,
  Signing,
} = require("aws-cdk-lib/aws-cloudfront");
const { S3BucketOrigin } = require("aws-cdk-lib/aws-cloudfront-origins");
const { ARecord, RecordTarget } = require("aws-cdk-lib/aws-route53");
const { CloudFrontTarget } = require("aws-cdk-lib/aws-route53-targets");

class DistributionStack extends Stack {
  /** @readonly */
  distribution;

  constructor(
    scope,
    id,
    /** @type import("./types").DistributionStackProps */ props
  ) {
    super(scope, id, props);
    const { originBucket, bucketDomainName, hostedZone } = props;

    const certificate = new Certificate(this, "BucketCertificate", {
      domainName: bucketDomainName,
      validation: CertificateValidation.fromDns(hostedZone),
    });

    const urlRewriteFunction = new Function(this, "UrlRewriteFunction", {
      code: FunctionCode.fromInline(`
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri.charAt(uri.length - 1) !== "/" && uri.indexOf(".") === -1) {
    uri += "/";
  }

  if (uri.charAt(uri.length - 1) === "/") {
    request.uri = uri + "index.html";
  }

  return request;
}`),
    });
    const originAccessControl = new S3OriginAccessControl(
      this,
      "OriginAccessControl",
      { signing: Signing.SIGV4_ALWAYS }
    );

    const distribution = new Distribution(this, "Distribution", {
      defaultBehavior: {
        allowedMethods: AllowedMethods.ALLOW_GET_HEAD,
        cachedMethods: CachedMethods.CACHE_GET_HEAD,
        cachePolicy: CachePolicy.CACHING_OPTIMIZED,
        viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        origin: S3BucketOrigin.withBucketDefaults(originBucket, {
          originAccessControlId: originAccessControl.originAccessControlId,
        }),
        functionAssociations: [
          {
            function: urlRewriteFunction,
            eventType: FunctionEventType.VIEWER_REQUEST,
          },
        ],
      },
      defaultRootObject: "index.html",
      errorResponses: [
        {
          httpStatus: 403,
          responseHttpStatus: 404,
          responsePagePath: "/404/index.html",
          ttl: Duration.seconds(0),
        },
        {
          httpStatus: 404,
          responsePagePath: "/404/index.html",
          ttl: Duration.seconds(0),
        },
      ],
      priceClass: PriceClass.PRICE_CLASS_200,
      certificate,
      domainNames: [bucketDomainName],
    });

    new ARecord(this, "ARecord", {
      recordName: bucketDomainName,
      zone: hostedZone,
      target: RecordTarget.fromAlias(new CloudFrontTarget(distribution)),
    });

    this.distribution = distribution;
  }
}

module.exports = { DistributionStack };
