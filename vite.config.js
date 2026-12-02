import { defineConfig } from "vite";
import { resolve } from "node:path";
export default defineConfig({
  server: { proxy: { "/api": "http://127.0.0.1:8080" } },
  base: "./",
  build: {
    rollupOptions: {
      input: {
        ...Object.fromEntries(
          [
            "index",
            "catalog",
            "category",
            "product",
            "order",
            "about",
            "guide",
            "contacts",
            "account",
            "compare",
          ].map((n) => [n, resolve(process.cwd(), n + ".html")]),
        ),
        productExample: resolve(process.cwd(), "examples/product-basics.html"),
      },
    },
  },
});
