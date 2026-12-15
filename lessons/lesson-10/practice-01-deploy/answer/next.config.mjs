/** @type {import('next').NextConfig} */
const nextConfig = {
  // create-next-app が書き込む cacheComponents: true は消しておく。
  // 残っていると Cloudflare ではまだ動かず、npm run preview で 500 エラーになる。
};

export default nextConfig;

// npm run dev のときも Cloudflare の設定（wrangler.jsonc）を読み込むための 1 行
import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
