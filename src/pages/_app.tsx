import MainLayout from "@/layout/MainLayout";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import type { NextPage } from "next";

type NextPageWithNoLayout = NextPage & {
  noLayout?: boolean;
};

type AppPropsWithNoLayout = AppProps & {
  Component: NextPageWithNoLayout;
};

export default function App({ Component, pageProps }: AppPropsWithNoLayout) {
  if (Component.noLayout) {
    return <Component {...pageProps} />;
  }

  return (
    <MainLayout>
      <Component {...pageProps} />
    </MainLayout>
  );
}
