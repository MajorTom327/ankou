[working-directory: 'app']
build:
  bun run build

install: build
  cp ./app/dist/ankou ~/bin
