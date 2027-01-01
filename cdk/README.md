AWS CDK によりインフラを自動生成します。

`.env` ファイルを作成し、以下の情報を設定します。ホストゾーンにドメインを設定済みである前提です。

- `APPLICATION_ID`: 再登録した楽天ウェブサービスのアプリ ID
- `APPLICATION_SECRET`: 新しい楽天ウェブサービスのアプリケーションシークレット。中継 API が楽天 API の `accessKey` ヘッダーとして設定します
- `HOSTED_ZONE_ID`: Route 53 に登録したドメインのホストゾーン ID
- `ZONE_NAME`: Route 53 に登録したドメインのホストゾーン名
- `API_SUBDOMAIN`: API のサブドメイン名
- `BUCKET_SUBDOMAIN`: 静的サイトをホストする S3 のサブドメイン

中継 API は `openapi.rakuten.co.jp` の楽天市場商品検索 API `20260701` を使用します。

リポジトリのルートで、以下のコマンドを実行してインフラを作成します。

```
npm run deploy:all -w cdk
```

サイトの更新時は、リポジトリのルートで以下のコマンドを実行します。

```
npm run build -w app
npm run deploy -w cdk
```
