#!/bin/sh
# Nightly backup: the database and the uploaded images, kept for 14 days.
set -eu
day=$(date +%Y-%m-%d)
pg_dump -h db -U restoweb -d restoweb -Fc -f "/backups/db-$day.dump.tmp" && mv "/backups/db-$day.dump.tmp" "/backups/db-$day.dump"
tar -czf "/backups/uploads-$day.tar.gz.tmp" -C /uploads . && mv "/backups/uploads-$day.tar.gz.tmp" "/backups/uploads-$day.tar.gz"
find /backups -name 'db-*.dump' -mtime +14 -delete
find /backups -name 'uploads-*.tar.gz' -mtime +14 -delete
echo "backup done $day: $(du -sh /backups | cut -f1) in total"
