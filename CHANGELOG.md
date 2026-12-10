# Changelog

All notable changes to [www.sonny.dev](https://www.sonny.dev) are written here for the people who visit it. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [3.3.0] - 2026-12-10

### Added

- Two new projects: Tunneler and devslot.
- Project cards link to the documentation when a project has one.

### Changed

- The projects are reordered: MyLinks, @minimalstuff/ui, Tunneler and devslot come first.
- Takumi, @minimalstuff/ui and Installerwindows.fr have new thumbnails.
- The description of @minimalstuff/ui says what the library offers: configurable components for mobile and desktop, with accessibility at its core.

## [3.2.1](https://github.com/Sonny93/www/compare/3.2.0...3.2.1) (2026-07-31)

## [3.2.0](https://github.com/Sonny93/www/compare/3.1.2...3.2.0) (2026-07-28)

### Features

* **blog:** add a breadcrumb trail to articles ([3329b1c](https://github.com/Sonny93/www/commit/3329b1c6e24b154a83e88ca5db56ee9e8e8fc24d))
* **blog:** publish a per-locale RSS feed ([c06af7d](https://github.com/Sonny93/www/commit/c06af7d2b4d56bf61b25ff7f1b1af617d5270121))
* **blog:** track and surface article revisions ([7cb2897](https://github.com/Sonny93/www/commit/7cb2897908064e32acd1c23a1b55056536f6f4d4))
* **seo:** brand page titles with the site name ([14ad85f](https://github.com/Sonny93/www/commit/14ad85f4a7ca2bc5559c7b820b2f933ecd8cce47))
* **seo:** declare the page author ([23efb6b](https://github.com/Sonny93/www/commit/23efb6b44a9cdde23c920672eee80c55cab6dff4))
* **seo:** describe the site with JSON-LD ([6c10cfa](https://github.com/Sonny93/www/commit/6c10cfa5692220bbc37196686d4bf42a5784a195))
* **seo:** expose article metadata to social crawlers ([d9b97aa](https://github.com/Sonny93/www/commit/d9b97aafa585d286ea880f442064c07e4f280bf8))
* **seo:** give each article its own OpenGraph card ([113b4cd](https://github.com/Sonny93/www/commit/113b4cd235cb548b06e83f53d222447c801bc790))
* **sitemap:** advertise article publication dates ([757c4e4](https://github.com/Sonny93/www/commit/757c4e4423b083f176a25275af37349fe416e830))

### Bug Fixes

* **a11y:** keep a single h1 per page ([90cf47e](https://github.com/Sonny93/www/commit/90cf47e0bc1ffaefbc3c1c911e1c6a60f34b1775))
* **deps:** restore the ignored pnpm settings ([cb68ae8](https://github.com/Sonny93/www/commit/cb68ae871030da9c94003fe636f6e82579a8936c))
* **deps:** step back from versions the release delay blocks ([420cfe6](https://github.com/Sonny93/www/commit/420cfe64f8ea00646fc83684dd919128c1d4dd81))
* **seo:** allow root page indexing ([e91afe3](https://github.com/Sonny93/www/commit/e91afe3f7adf0a4b9eb7f8b4332348ec969c6a81))
* **sitemap:** drop duplicate hreflang on homepage ([98bbf6d](https://github.com/Sonny93/www/commit/98bbf6dab4d679e614d7b2eb0932a5add6117f61))

## [3.1.2](https://github.com/Sonny93/www/compare/3.1.1...3.1.2) (2026-07-12)

### Features

* **markdown:** add hover animation to article links ([03ef20e](https://github.com/Sonny93/www/commit/03ef20e5946219060dd306b1ff765e9e1fee76c8))

### Bug Fixes

* **markdown:** repair broken article link color ([3077b77](https://github.com/Sonny93/www/commit/3077b77d352b5c8cbcf785c61be7d52a7d178d81))

## [3.1.1](https://github.com/Sonny93/www/compare/3.1.0...3.1.1) (2026-07-12)

### Features

* **cloudflare-proxy-vps:** add guide to hide VPS IP behind Cloudflare proxy ([387328a](https://github.com/Sonny93/www/commit/387328a625ba57060c4e04fee8c88d9dc7e3b000))
* **setup-new-server:** add PowerShell equivalent for ssh-copy-id ([9d4b9cc](https://github.com/Sonny93/www/commit/9d4b9cc831adc9788dad15926f76cfa1e4a98804))
* **setup-new-server:** document ufw-docker setup and testing workflow ([007ca33](https://github.com/Sonny93/www/commit/007ca333206c342d173dacea3ddfb1a47b676c40))

### Bug Fixes

* **background:** correct latest experience employer name ([e99e5b0](https://github.com/Sonny93/www/commit/e99e5b0cbce63493024206ac57194945e369fca1))
* **background:** remove em dash from timeline labels ([e4ef8e7](https://github.com/Sonny93/www/commit/e4ef8e774ae969385b87f092f1a346235f79417e))
* **cards:** give post/project titles distinct link color ([1bbb7af](https://github.com/Sonny93/www/commit/1bbb7afbde5e6487969b28c255fa28d7d86b5255))
* **i18n:** remove em dash from home hero headline ([cd2a30f](https://github.com/Sonny93/www/commit/cd2a30f0084b5d6cf44f9e5b574a80f6683b005e))
* **setup-new-server:** correct MOTD script deps and generalize cleanup ([c1d733e](https://github.com/Sonny93/www/commit/c1d733eefac4ed81b0b48b01f25c232d29359942))
* **setup-new-server:** cross-link Cloudflare guide, fix wtmpdb/em dash nits ([2af87e1](https://github.com/Sonny93/www/commit/2af87e16ef4b2d99b9e07e03276f5cde5f18a01d))
* **setup-new-server:** use logname instead of $USER in MOTD script ([c06d4a8](https://github.com/Sonny93/www/commit/c06d4a8462909bc591af109d2005dc687ce85a1e))

## [3.1.0](https://github.com/Sonny93/portfolio/compare/3.0.3...3.1.0) (2026-07-10)

### Features

* **posts:** add ufw firewall section to setup-new-server ([df7efea](https://github.com/Sonny93/portfolio/commit/df7efeac19372de3bbe09e90fcdbcd03f5cbef63))
* **space-background:** adapt render fps to device refresh rate ([ce6ea5b](https://github.com/Sonny93/portfolio/commit/ce6ea5bb314ba45fe0dffdcbadbd18b2d80199de))
* **space-background:** ease warp transitions and add comet streaks ([ce41d89](https://github.com/Sonny93/portfolio/commit/ce41d899a03901fdc501421fd1832541334c6f44))

## [3.0.3](https://github.com/Sonny93/portfolio/compare/3.0.2...3.0.3) (2026-07-10)

### Features

* **posts:** add setup-new-server guide (en/fr) ([97f1b9f](https://github.com/Sonny93/portfolio/commit/97f1b9f746d7fbf7929c57f96aec944081e91fb3))
* **seo:** add missing Open Graph and Twitter Card tags ([36265da](https://github.com/Sonny93/portfolio/commit/36265daa685b7c8b229b179c86ffbce5695668c8))

### Bug Fixes

* code tag white space ([9802c41](https://github.com/Sonny93/portfolio/commit/9802c41c628368ebc28ae4723b928ad2c8dc19b2))

## [3.0.2](https://github.com/Sonny93/portfolio/compare/3.0.1...3.0.2) (2026-07-04)

### Bug Fixes

* homepage hero top margin ([f3cee5c](https://github.com/Sonny93/portfolio/commit/f3cee5cd30a0ea1341c884219794a3fad815e405))
* **i18n:** rewrite homepage hero presentations ([3b7e63f](https://github.com/Sonny93/portfolio/commit/3b7e63fc0238993511f5255c175c9b6c89f488ec))

## [3.0.1](https://github.com/Sonny93/portfolio/compare/3.0.0...3.0.1) (2026-07-03)

### Bug Fixes

* **layout:** fix mobile overflow from fixed-width page wrapper ([300b655](https://github.com/Sonny93/portfolio/commit/300b6551e06ad11d4a5a0d23ed9a9622a6816e01))

## 3.0.0 (2026-07-03)

### Features

* add analytic (hotjar & umami) ([719e4be](https://github.com/Sonny93/portfolio/commit/719e4beae7207dacf41da6944a43bef5d6e24e36))
* add discord profile link ([5e95ac1](https://github.com/Sonny93/portfolio/commit/5e95ac116dcfc160e19adbb35801f4a8429ec85e))
* add installerwindows.fr github link ([8ef1ce2](https://github.com/Sonny93/portfolio/commit/8ef1ce24ef512a5a6c64a5335dae394697756de0))
* add new skills ([c0e9141](https://github.com/Sonny93/portfolio/commit/c0e9141ac82d6aca934ed64ca36c749e8deb7f0c))
* add new technos knowed ([13a0d26](https://github.com/Sonny93/portfolio/commit/13a0d26383433f1bdff372eccf03ab2e1dcd0088))
* **astro:** build home, blog and 404 pages ([53fe3d9](https://github.com/Sonny93/portfolio/commit/53fe3d918d1b1dbd00b4e2f664b31c688f218e0f))
* **astro:** migrate content to collections and typed data modules ([d129de1](https://github.com/Sonny93/portfolio/commit/d129de1ab5313fd66bb3fbf1a95a18e0115e5a7b))
* **astro:** port layouts and static components ([fb07a58](https://github.com/Sonny93/portfolio/commit/fb07a58bccece61961120bbe1cc85b2778240f26))
* **astro:** port three.js space background to vanilla script ([8968426](https://github.com/Sonny93/portfolio/commit/89684266133ab5527485bc9bad232a928c4cd87a))
* **astro:** scaffold Astro alongside AdonisJS ([83462f8](https://github.com/Sonny93/portfolio/commit/83462f8b97ee6d485ad60a3258c540c96a6d7185))
* **astro:** wire i18n routing, UI strings and locale switcher ([f900af7](https://github.com/Sonny93/portfolio/commit/f900af788cc91b463e02e362b473c8932b9073ba))
* **background:** add formations timeline and dedicated background page ([697170e](https://github.com/Sonny93/portfolio/commit/697170ece168501a01403285b057fdc1478c89ea))
* **blog:** localize posts by language and add tag colors ([2d62a7b](https://github.com/Sonny93/portfolio/commit/2d62a7bf12d2afa81f26b83ea742a8edf5a0bee3))
* change "see repo" button style ([1edec3a](https://github.com/Sonny93/portfolio/commit/1edec3a957d1b45790ec8de326d4ae59b47a45b1))
* change contact form label + fix import ([796e212](https://github.com/Sonny93/portfolio/commit/796e212ea83d36115fcaf5312c5ca2bc68218f0a))
* change current formation ([75eb4b8](https://github.com/Sonny93/portfolio/commit/75eb4b8f7018db99bcf53e7893c53bb01d97820c))
* change home title ([a0cdfcd](https://github.com/Sonny93/portfolio/commit/a0cdfcd91b6e242d978c71317426d7b24969a41a))
* change section background images ([367d4ee](https://github.com/Sonny93/portfolio/commit/367d4ee28f2581dade56b3aacd9bf91606fc6c91))
* change some project infos ([197edfa](https://github.com/Sonny93/portfolio/commit/197edfaa72ab76e8555b8a9968592248aad241b9))
* change version link color ([0d77427](https://github.com/Sonny93/portfolio/commit/0d77427f713f407729ad65a32e5e897c76ccea20))
* **config:** add nowrap style to markdown preformatted text ([7b96ac4](https://github.com/Sonny93/portfolio/commit/7b96ac406c55436a8b559811d538861ff1bc1c0a))
* **deploy:** add GitHub Pages workflow, CNAME, favicon and sitemap ([8de28b1](https://github.com/Sonny93/portfolio/commit/8de28b1ab3ba98a7372f73b4d6ddbf61a1f1bc65))
* **design:** extend HUD theme to hero and post cards ([5d61bb5](https://github.com/Sonny93/portfolio/commit/5d61bb567a30b2253f6f1685cb783d324b2d42dc))
* **docs:** enhance permissions documentation with detailed explanations and examples ([754b577](https://github.com/Sonny93/portfolio/commit/754b5776865fcc9dbfff2fefa1446bacbbb274d0))
* **home:** add link to view all posts in the homepage ([b779d55](https://github.com/Sonny93/portfolio/commit/b779d551a2004977997c7f1f7f18928d3d44effe))
* **home:** fix layout overflow and display the 3 latest posts on the homepage ([6accff4](https://github.com/Sonny93/portfolio/commit/6accff48b863bcc75943f9cce64eaa9ef6de9cf4))
* **home:** update hero highlights and enhance homepage layout ([2ebfa5a](https://github.com/Sonny93/portfolio/commit/2ebfa5a310f5114489c1a5c2d61036a3d371f38e))
* **i18n:** add fr/en translation ([513357a](https://github.com/Sonny93/portfolio/commit/513357ae9061fddb9b4f9da8224f9b776ffbf5d1))
* **i18n:** localize experience and formation content ([bb78886](https://github.com/Sonny93/portfolio/commit/bb7888609bea754fa6287da64a1cf7191b5530b2))
* implement experience, project, and post collections with transformers and services ([10bd04f](https://github.com/Sonny93/portfolio/commit/10bd04f235734ed9972e8f01ad424c55d6a4b4e7))
* improve default layout ([6a67551](https://github.com/Sonny93/portfolio/commit/6a675516ef7ae38e35e1a902793aedf265c2aa3c))
* **kubernetes:** update title and description for Kubernetes tips post ([54e813e](https://github.com/Sonny93/portfolio/commit/54e813e8c10d8adab55fa72dd4d48e1afe63af09))
* **navigation:** add headroom to the navbar and footer ([0610a7d](https://github.com/Sonny93/portfolio/commit/0610a7d2bcecdd7fe97dcb25a10bc5b7a051e6cd))
* **nav:** rework navbar/footer and audit frontend accessibility ([a02444c](https://github.com/Sonny93/portfolio/commit/a02444c04b701df81278816d045b88855a609be6))
* **page-transition:** implement page transition animations and hooks ([4e1a199](https://github.com/Sonny93/portfolio/commit/4e1a199ca9097df21b74656c253811684956e153))
* **posts:** add markdown-it and shiki to parse markdown content and apply syntax highlighting ([da70ea1](https://github.com/Sonny93/portfolio/commit/da70ea10f595c9e4272cb4528b4850c9238aca5e))
* **posts:** add post collections ([4ba0f65](https://github.com/Sonny93/portfolio/commit/4ba0f65e0fdba432916f14658bab62162cedc2c1))
* **posts:** add post estimated read time ([85f3af4](https://github.com/Sonny93/portfolio/commit/85f3af4333c60ba0a7dcc387b542cf01f32c1253))
* **posts:** add show posts and show post routes, controllers, and views ([45463cc](https://github.com/Sonny93/portfolio/commit/45463cc41e8bbd04064922811c06c3736ebe54df))
* **posts:** implement PostMarkdownLoader and update post schema with contentPath ([9c50df0](https://github.com/Sonny93/portfolio/commit/9c50df0e29d76900dcf1e4ab2568c9df56fc8abc))
* **projects:** add projects showcase with automated screenshots ([04b5673](https://github.com/Sonny93/portfolio/commit/04b56738b319b3c3f7eb4b022ad68b96009597fc))
* recreate from scratch "parcours" section ([8015cfd](https://github.com/Sonny93/portfolio/commit/8015cfd9872d40ebc153836efb9c50df5e5de1af))
* remove from email field ([ee2edab](https://github.com/Sonny93/portfolio/commit/ee2edab78275ddc795b60869336e7388df277817))
* remove mulish font + update some styles ([3b09eef](https://github.com/Sonny93/portfolio/commit/3b09eefb793ccb823293204fe48c618c8d2acce7))
* remove next-upload project link ([534cea2](https://github.com/Sonny93/portfolio/commit/534cea2f1e92252124d14d2dc529f6568774900e))
* rounded scrollbar ([2eae68c](https://github.com/Sonny93/portfolio/commit/2eae68c36c2cb7fd5f3d85ab01d28648d345303c))
* **section_title:** update layout and styling for SectionTitle component ([872817b](https://github.com/Sonny93/portfolio/commit/872817b37600a218dc8b4c747c0d7540f3d90ea3))
* **show_post:** add post title ([584f1fe](https://github.com/Sonny93/portfolio/commit/584f1fed2fdd7e43b0547605eda08cabff71b8fa))
* **timeline:** redesign experience timeline as a signal log ([c88ed2d](https://github.com/Sonny93/portfolio/commit/c88ed2d182ef2a6ada9af9af24e52c02d22998e5))
* update link & description MyLinks ([008b1d1](https://github.com/Sonny93/portfolio/commit/008b1d18da08873835cb96669482664026d9bc86))
* update VSCode settings and improve linting commands in package.json ([1463411](https://github.com/Sonny93/portfolio/commit/14634112ead676ff4f4e274b3c007241fed53a9d))
* use Luxon DateTime serializer in transformers and add new components for post display ([78e7fe8](https://github.com/Sonny93/portfolio/commit/78e7fe88c86cdb937ba70ab13d4ae63d497577ac))

### Bug Fixes

* accessibility & performance ([7105ec6](https://github.com/Sonny93/portfolio/commit/7105ec63c5ec3795f70b7f5cc97319433d27882e))
* **astro:** restore visual parity with the Adonis site ([2a12848](https://github.com/Sonny93/portfolio/commit/2a12848fbeaa497c628bae5cd4808106795b44fb))
* change umami script path ([cc6ab99](https://github.com/Sonny93/portfolio/commit/cc6ab99749e5eef6cf6f289e06800cb280d2667f))
* **collections:** update collection cache to use app.inProduction ([38fe13d](https://github.com/Sonny93/portfolio/commit/38fe13ded13acc5ef6617220f7156d32ca6ec8c0))
* correction texte section accueil ([62bb308](https://github.com/Sonny93/portfolio/commit/62bb30868bcc2e7eccdd75a600c5d390ca3e6412))
* css & typos ([b759e9f](https://github.com/Sonny93/portfolio/commit/b759e9ff9c09fb612510f5643065ee3b2fedaf89))
* détection section active ([9358a7b](https://github.com/Sonny93/portfolio/commit/9358a7bdd9a8e0c81e2834dde46695d142ed4806))
* détection section active ([ff856dc](https://github.com/Sonny93/portfolio/commit/ff856dc21159aeec43093ee86c9e32b2fd3e38b5))
* ipssi website url ([1829d6e](https://github.com/Sonny93/portfolio/commit/1829d6ef36d6ec90726102fba30a6c1166e8670c))
* last ending formation date ([4f55298](https://github.com/Sonny93/portfolio/commit/4f552983fe9a5e446ab733bc2f40ba40425f30ab))
* **layouts:** standardize width class for layout components ([8e5fca1](https://github.com/Sonny93/portfolio/commit/8e5fca167b87c88e2d3c23ded1b6975b55bc4ebb))
* mobile home title & timelines gap ([b8db734](https://github.com/Sonny93/portfolio/commit/b8db73455574623a2e1f4a5a2553e84479f632f0))
* **navbar:** repair mobile menu toggle icon and panel animation ([9b4729e](https://github.com/Sonny93/portfolio/commit/9b4729e76a19d49006a31900a2d237e7868a20e5))
* prefetch background images ([7e635e5](https://github.com/Sonny93/portfolio/commit/7e635e543f3c3dd7faf406d70662c9c842d054ce))
* **projects:** resolve thumbnail path from cwd instead of import.meta.url ([fb5d087](https://github.com/Sonny93/portfolio/commit/fb5d087b0c98f28b1d058736795e91a55dbc7615))
* React UMD global error + remove useless stuff ([0c0e121](https://github.com/Sonny93/portfolio/commit/0c0e121f4120270964e3d90fe9771ad4ca843a31))
* remove main tag keys ([3fae18e](https://github.com/Sonny93/portfolio/commit/3fae18ecfb736dc3538550ee797020e81c96018c))
* responsive ([612066a](https://github.com/Sonny93/portfolio/commit/612066abbb35c00b68835f1d55e9c8c48d22e94f))
* rtc devices tester link project ([822b9eb](https://github.com/Sonny93/portfolio/commit/822b9ebbd40c183ed54852dc3329fff3c56ca591))
* semantic error ([7e13c97](https://github.com/Sonny93/portfolio/commit/7e13c97d867106d89dd99f8a88332a3cdb29dcf5))
* typo + add my-links github ([278da07](https://github.com/Sonny93/portfolio/commit/278da078b348c5a0854880c842e01354dbb45d30))

[Unreleased]: https://github.com/Sonny93/www.sonny.dev/compare/3.3.0...HEAD
[3.3.0]: https://github.com/Sonny93/www.sonny.dev/compare/0aceab7...3.3.0
