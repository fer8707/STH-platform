# STHAC — Contexto del proyecto

Plataforma web de **Science, Tech & Humanities A.C.** (asociación sin fines de lucro). Es un MVP con **presupuesto mínimo**: antes de crear recursos que cuesten dinero en GCP, pregunta.

## Arquitectura
- **Sitio institucional** (este repo): Next.js 16 + MUI, bilingüe es/en (`src/lib/i18n.tsx`). Corre en Cloud Run, servicio `sthac-web` (us-central1), publicado en https://sthac.org.
- **Revista**: Open Journal Systems (OJS 3.5) en https://journal.sthac.org. Maneja autores, revisores, editores, administradores, dictámenes y volúmenes publicados. El sitio solo enlaza a OJS (`src/lib/journal.ts`, variable `NEXT_PUBLIC_JOURNAL_URL`). No hay login ni envío de artículos en Next.js; se eliminó todo el código de Firebase a propósito.
- **GCP**: proyecto `sthac-484120`. DNS en Cloud DNS, zona `sthac-org`.
  - VM `ojs` (e2-micro, us-central1-a, nivel gratuito) con docker-compose: MariaDB + OJS (`pkpofficial/ojs`) + Caddy (HTTPS automático). IP estática `ojs-ip`.
  - Acceso a la VM solo por IAP: `gcloud compute ssh ojs --zone us-central1-a --project sthac-484120 --tunnel-through-iap`. El firewall solo abre 80/443 al público.
  - Config de OJS y compose: `infra/ojs/` (ver su README). Los secretos viven en `~/STH-platform/infra/ojs/.env` dentro de la VM; **nunca** en git.
- **CI/CD** (GitHub Actions): `ci.yml` (lint + build) en cada push; `deploy.yml` (manual, `workflow_dispatch`) construye la imagen y despliega a Cloud Run con Workload Identity Federation. Secretos del repo: `GCP_WIF_PROVIDER`, `GCP_DEPLOY_SA`.

## Estado actual
- Sitio institucional desplegado. `npm audit`: 0 vulnerabilidades.
- Se borraron el servicio `sthac-plataforma` y los datos de Firestore (ya no se usa Firebase en el código).
- **OJS: contenedores corriendo pero SIN instalar.** El Caddyfile de la VM está bloqueado a propósito (responde 503 "Sitio en construccion"); el original está en `Caddyfile.open` en la VM. Motivo: el instalador web, abierto a internet, permitiría a cualquiera crear el administrador. Para instalar, abrir el acceso solo a la IP pública de quien instala (matcher `remote_ip` de Caddy), completar el instalador y luego restaurar `Caddyfile.open`.

## Pendientes
1. Instalar OJS (BD `mysqli`, host `db`, usuario/base `pkp`, archivos en `/var/www/files`, sin "crear BD" ni Beacon).
2. Tras instalar, en `volumes/config/pkp.config.inc.php`: `base_url`, `force_ssl = On`, `trust_x_forwarded_for = On`, SMTP gratuito (p. ej. Brevo).
3. Reabrir el sitio al público y verificar que el instalador ya no sea accesible.
4. Configurar la revista: secciones, roles, tipo de revisión (por decidir), licencia.
5. Respaldos diarios con `infra/ojs/backup.sh` a un bucket de Cloud Storage + snapshot del disco.
6. Reemplazar textos provisionales y añadir los datos de contacto reales de la asociación.

## Reglas de trabajo
- Autor de los commits: **Fer Tavera**. No agregar coautores ni menciones de herramientas de IA en commits o PRs.
- Antes de acciones destructivas o con costo (borrar recursos, `docker-compose down -v`, cambiar tipo de VM, tocar DNS), pedir confirmación.
- No subir contraseñas, `.env` ni `pkp.config.inc.php`.
- La red corporativa de la persona que mantiene el proyecto bloquea `journal.sthac.org` desde su equipo; no intentes saltarte filtros de red. Verifica desde la VM (por IAP) o desde otra red.
- Comandos útiles: `npm run dev`, `npm run lint`, `npm run build`. Dockerfile con salida `standalone`.
