# OJS en una VM de GCP (revista.sthac.org)

Costo estimado: VM e2-small (~$12/mes) + IP estática en uso (gratis mientras esté asignada a una VM encendida) + disco 20 GB.

## 1. Crear la infraestructura (una sola vez; requiere habilitar la API de Compute Engine)
```
gcloud services enable compute.googleapis.com --project sthac-484120
gcloud compute addresses create ojs-ip --region us-central1 --project sthac-484120
gcloud compute instances create ojs --zone us-central1-a --machine-type e2-small \
  --image-family debian-12 --image-project debian-cloud --boot-disk-size 20GB \
  --address ojs-ip --tags http-server,https-server --project sthac-484120
gcloud compute firewall-rules create allow-web --allow tcp:80,tcp:443 \
  --target-tags http-server,https-server --project sthac-484120
```
Evita abrir el puerto 22 a todo internet: usa `gcloud compute ssh` (IAP) o restringe por IP.

## 2. DNS
Registro A `revista.sthac.org` → IP de `ojs-ip` en la zona `sthac-org` de Cloud DNS.

## 3. En la VM
```
sudo apt update && sudo apt install -y docker.io docker-compose-v2 git
git clone https://github.com/fer8707/STH-platform.git && cd STH-platform/infra/ojs
cp .env.example .env && nano .env            # contraseñas reales
source .env && wget "https://github.com/pkp/ojs/raw/${PKP_VERSION}/config.TEMPLATE.inc.php" -O volumes/config/pkp.config.inc.php
sudo chown -R 33:33 volumes/config
docker compose up -d
```
Entra a https://revista.sthac.org y completa el instalador web: BD `mysqli`, host `db`, usuario `pkp`, base `pkp`, desmarca "crear base de datos" y "Beacon", archivos en `/var/www/files`.

Después, en `volumes/config/pkp.config.inc.php`: `base_url = "https://revista.sthac.org"`, `force_ssl = On`, `trust_x_forwarded_for = On`, y configura SMTP (`[email]`). Reinicia con `docker compose restart app`.

## 4. Respaldos y actualizaciones
- `backup.sh` + cron diario hacia un bucket de Cloud Storage; además, un snapshot programado del disco.
- Actualizar OJS: cambia `PKP_VERSION`, `docker compose pull && docker compose up -d` (haz respaldo antes).
