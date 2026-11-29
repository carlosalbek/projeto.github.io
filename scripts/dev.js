import { spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const frontend = path.join(raiz, 'frontend')
const backend = path.join(raiz, 'backend')
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'

for (const [nome, pasta] of [['backend', backend], ['frontend', frontend]]) {
  if (existsSync(path.join(pasta, 'node_modules'))) continue
  console.log(`[dev] Instalando dependências do ${nome} (primeira execução)...`)
  const r = spawnSync(npm, ['install'], { cwd: pasta, stdio: 'inherit', shell: process.platform === 'win32' })
  if (r.status !== 0) process.exit(r.status || 1)
}

const filhos = [
  spawn(process.execPath, ['--watch', 'src/server.js'], { cwd: backend, stdio: 'inherit' }),
  spawn(npm, ['run', 'dev:front'], { cwd: frontend, stdio: 'inherit', shell: process.platform === 'win32' }),
]

let saindo = false
const encerrar = (codigo = 0) => {
  if (saindo) return
  saindo = true
  filhos.forEach((f) => { try { f.kill() } catch {} })
  process.exit(codigo)
}
filhos.forEach((f) => f.on('exit', (c) => encerrar(c || 0)))
process.on('SIGINT', () => encerrar(0))
process.on('SIGTERM', () => encerrar(0))
