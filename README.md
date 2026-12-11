# Portfolio

My personal portfolio site, live at [jipmorien.com](https://jipmorien.com). Built with Astro, GSAP and Lenis; project pages come from the Markdown files in `src/content/projects/`.

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in ./dist
```

## Deployment

The site is a static build served by Caddy in a Docker container (see `Dockerfile`). It runs on my homelab and is reachable through a Cloudflare Tunnel, so no ports are open to the internet.

To deploy a new version on the server:

```sh
git pull
docker build -t portfolio .
docker rm -f portfolio
docker run -d --name portfolio --restart unless-stopped -p 127.0.0.1:<port>:80 portfolio
```

The tunnel's ingress rule for the domain points to `http://localhost:<port>`.
