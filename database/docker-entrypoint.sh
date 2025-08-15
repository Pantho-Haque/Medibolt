echo "Starting database Server"
echo "Installing dependencies..."
pnpm install

RUN_DB_MIGRATE=${RUN_DB_MIGRATE:-"false"}

if [ "$RUN_DB_MIGRATE" = "true" ]; then
    echo "Running database migration..."
    pnpm run db:reset
    pnpm run db:migrate
else
    echo "Skipping database migration (RUN_DB_MIGRATE not set to 'true')"
fi


RUN_DB_SEED=${RUN_DB_SEED:-"false"}
if [ "$RUN_DB_SEED" = "true" ]; then
    echo "Running database seed..."
    pnpm run db:seed
else
    echo "Skipping database seed (RUN_DB_SEED not set to 'true')"
fi

echo "Starting development server..."
pnpm run start