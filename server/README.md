# PostgreSQL Docker Setup

## Como subir o banco

```bash
cd server
docker-compose up -d
```

## Como parar o banco

```bash
docker-compose down
```

## Para resetar o banco (apaga dados)

```bash
docker-compose down -v
```

## Verificar status

```bash
docker-compose ps
```

## Acessar logs

```bash
docker-compose logs -f db
```

## Credenciais

Veja o arquivo `.env` para as credenciais do banco.
