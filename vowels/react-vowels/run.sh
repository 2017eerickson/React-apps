docker run \
  --rm \
  -p 5170:5170 \
  -v $(pwd):/app \
  -v /app/node_modules \
  --name vowels-con\
  vowels-con