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

// Em dev local o Vite não executa PHP. Esta rota sobe um servidor PHP embutido
// (php -S) com api/atendente.php, o MESMO arquivo que vai para a Hostinger, e
// encaminha as requisições para ele. A chave vem do .env (GEMINI_API_KEY).
// Opcional no .env: PHP_BIN (caminho do php.exe) e PHP_CAINFO (certificados SSL).
import { spawn } from 'node:child_process'
import http from 'node:http'

function atendenteApiDev(env) {
  const PORT = 8787
  return {
    name: 'atendente-api-dev',
    configureServer(server) {
      const phpBin = env.PHP_BIN || 'php'
      const args = []
      if (env.PHP_CAINFO) args.push('-d', `curl.cainfo=${env.PHP_CAINFO}`)
      args.push('-S', `127.0.0.1:${PORT}`, path.resolve(server.config.root, 'public/api/atendente.php'))
      const php = spawn(phpBin, args, {
        env: { ...process.env, ...env },
        stdio: ['ignore', 'ignore', 'pipe']
      })
      php.stderr.on('data', d => {
        const t = String(d)
        if (/error|fatal|failed/i.test(t)) console.error('[atendente php]', t.trim())
      })
      php.on('error', () => console.error('[atendente] PHP não encontrado. Defina PHP_BIN no .env.'))
      server.httpServer?.on('close', () => php.kill())
      process.on('exit', () => php.kill())

      server.middlewares.use('/api/atendente.php', (req, res) => {
        const proxy = http.request({
          host: '127.0.0.1', port: PORT, path: '/', method: req.method, headers: req.headers
        }, up => {
          res.statusCode = up.statusCode
          for (const [k, v] of Object.entries(up.headers)) res.setHeader(k, v)
          up.pipe(res)
        })
        proxy.on('error', () => {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify({ error: 'php-dev' }))
        })
        req.pipe(proxy)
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
