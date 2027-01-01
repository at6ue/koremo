// @ts-check

const { Stack, RemovalPolicy } = require("aws-cdk-lib");
const { PolicyStatement, ServicePrincipal } = require("aws-cdk-lib/aws-iam");
const { Bucket, BlockPublicAccess } = require("aws-cdk-lib/aws-s3");

class BucketStack extends Stack {
  /** @readonly */
  bucket;

  constructor(scope, id, props) {
    super(scope, id, props);

    const bucket = new Bucket(this, "Bucket", {
      removalPolicy: RemovalPolicy.DESTROY,
      blockPublicAccess: BlockPublicAccess.BLOCK_ALL,
    });

    bucket.addToResourcePolicy(
      new PolicyStatement({
        actions: ["s3:GetObject"],
        principals: [new ServicePrincipal("cloudfront.amazonaws.com")],
        conditions: {
          StringEquals: {
            "AWS:SourceAccount": Stack.of(this).account,
          },
          ArnLike: {
            "AWS:SourceArn": `arn:${Stack.of(this).partition}:cloudfront::${Stack.of(this).account}:distribution/*`,
          },
        },
        resources: [bucket.arnForObjects("*")],
      })
    );

    this.bucket = bucket;
  }
}

module.exports = { BucketStack };
