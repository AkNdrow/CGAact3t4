Objetivo Central
Debes crear un CRUD en Laravel 12 (basado en los videos 1 al 30 de la playlist) y desplegarlo en tu ruta personal dentro del VPS de tu equipo, usando el entorno nativo (Nginx, PHP, MySQL), sin usar XAMPP.

Fase 1: Desarrollo Local

Proyecto único: Crea una entidad propia (como Curso o Vehículo, no copies la del video).

CRUD y Paginación: Haz las funciones de crear, leer, actualizar y eliminar, e incluye paginación.

Datos de prueba: Usa Seeders y/o Factories para generar al menos 15-20 registros falsos.

Relaciones Eloquent: Implementa y muestra en tus vistas dos tipos de relaciones: una de 1 a muchos y otra de muchos a muchos.

Nota: Puedes usar DBeaver o la herramienta que prefieras para gestionar tu base de datos local.

Fase 2: Despliegue en el VPS

GitHub: Sube tu código a un repositorio llamado TUSINICIALESact3_t4 (asegúrate de que el .gitignore excluya .env y la carpeta vendor/).

Clonado y Configuración: Clona el repo en tu carpeta personal del VPS (/TUSINICIALESact3t4/), ejecuta composer install y configura manualmente el archivo .env del servidor.

Nginx y Base de Datos: Apunta Nginx a la carpeta public/ de tu proyecto y ejecuta php artisan migrate --seed para crear y poblar tus tablas en el VPS. Verifica que la web cargue correctamente.

Fase 3: Entrega en Classroom
Debes entregar lo siguiente:

Explicación 1: Diferencia entre relación "uno a muchos" y "muchos a muchos" aplicando un ejemplo de tu propio proyecto.

Explicación 2: Para qué sirve un Seeder, para qué un Factory, cuál usaste y por qué.

Enlaces: El link de tu repositorio de GitHub y el link de tu proyecto corriendo en el VPS.