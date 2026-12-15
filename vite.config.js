import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// Recarrega a página sozinha ao salvar qualquer arquivo de public/ (css, js, imagens)
// ou o index.html. O Vite não observa public/ por padrão.
function liveReloadPublic() {
  return {
    name: 'live-reload-public',
    configureServer(server) {
      const pub = path.resolve(server.config.root, 'public')
      const html = path.resolve(server.config.root, 'index.html')
      server.watcher.add([pub, html])
      const reload = file => {
        const f = path.resolve(file)
        if (f.startsWith(pub) || f === html) server.ws.send({ type: 'full-reload', path: '*' })
      }
      server.watcher.on('change', reload)
      server.watcher.on('add', reload)
    }
  }
}

// Em dev local o Vite não executa funções serverless. Esta rota simula /api/atendente
// usando o mesmo handler de api/atendente.js e as variáveis do arquivo .env.
function atendenteApiDev(env) {
  return {
    name: 'atendente-api-dev',
    configureServer(server) {
      Object.assign(process.env, env)
      server.middlewares.use('/api/atendente', async (req, res) => {
        // Monta req.body e um res compatível com o handler (status().json()).
        let raw = ''
        for await (const chunk of req) raw += chunk
        try { req.body = raw ? JSON.parse(raw) : {} } catch { req.body = {} }
        res.status = code => { res.statusCode = code; return res }
        res.json = data => {
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(data))
        }
        try {
          const mod = await server.ssrLoadModule('/api/atendente.js')
          await mod.default(req, res)
        } catch (e) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: 'dev' }))
        }
      })
    }
  }
}

// base './' deixa o build funcionar em qualquer pasta/hospedagem.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), liveReloadPublic(), atendenteApiDev(loadEnv(mode, process.cwd(), ''))],
  server: { host: true, port: 5173, strictPort: true }
}))
