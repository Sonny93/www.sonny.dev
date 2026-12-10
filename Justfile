dev:
	@pnpm run dev

build:
	@pnpm run build

release increment:
	@gh workflow run release.yml -f increment={{increment}}

format:
	@pnpm run format
