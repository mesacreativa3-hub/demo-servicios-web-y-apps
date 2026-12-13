import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ErrorComponentProps } from "@tanstack/react-router";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

// Página 404 en español con la identidad de Mesa Creativa (oscuro, crema y dorado). Sin recursos externos.
const MC = {
  pagina: {
    minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px",
    background: "radial-gradient(circle at 50% 35%, #2a2112 0%, #14110b 55%, #0d0b07 100%)", color: "#f3ead7",
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", textAlign: "center" as const,
  },
  caja: { maxWidth: 440 },
  marca: { fontSize: ".75rem", letterSpacing: ".28em", textTransform: "uppercase" as const, color: "#d9b44a", margin: "0 0 18px" },
  num: { fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "5.5rem", lineHeight: 1, margin: 0, color: "#d9b44a", fontWeight: 400 },
  tit: { fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "1.6rem", fontWeight: 400, margin: "14px 0 10px" },
  txt: { color: "#cfc4ad", lineHeight: 1.55, margin: "0 0 26px" },
  btn: {
    display: "inline-block", padding: "14px 26px", borderRadius: 999, background: "linear-gradient(135deg,#d9b44a,#b8892a)",
    color: "#17140c", fontWeight: 700, textDecoration: "none", letterSpacing: ".06em",
  },
  sec: { display: "block", marginTop: 16, color: "#d9b44a", fontSize: ".95rem" },
};

function NotFoundComponent() {
  return (
    <main style={MC.pagina} lang="es">
      <div style={MC.caja}>
        <p style={MC.marca}>Mesa Creativa</p>
        <p style={MC.num} aria-hidden="true">404</p>
        <h1 style={MC.tit}>Esta página no existe</h1>
        <p style={MC.txt}>
          Puede que el enlace esté mal escrito o que la página se haya movido. Vuelve al inicio para ver nuestros planes y
          ejemplos.
        </p>
        <a href="/" style={MC.btn}>
          Volver al inicio
        </a>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página no se pudo cargar
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo falló por nuestra parte. Prueba a recargar o vuelve al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Reintentar
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Mesa Creativa" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Mesa Creativa" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
