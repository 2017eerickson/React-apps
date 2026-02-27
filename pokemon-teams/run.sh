docker build --quiet -t pokemon-teams .
docker run \
  --rm \
  -p 5176:5176 \
  -v $(pwd):/app \
  -v /app/node_modules \
  --name react-container \
  pokemon-teams