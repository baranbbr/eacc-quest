import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Banner, Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

export const metadata = {
	// Define your metadata here
	// For more information on metadata API, see: https://nextjs.org/docs/app/building-your-application/optimizing/metadata
}

const navbar = (
	<Navbar
		logo={<span>eacc.quest</span>}
		logoLink='/'
		projectLink='https://github.com/baranbbr/eacc-quest'
		chatLink='https://x.com/eacc_quest'
		chatIcon={
			<svg
				width='23'
				height='23.51'
				viewBox='0 0 1200 1227'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'>
				<path
					d='M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z'
					fill='white'
				/>
			</svg>
		}
		// ... Your additional navbar options
	/>
)
const footer = (
	<Footer>
		<div>
			<p>eacc.quest is built by the community, for humanity.</p>
			<p>
				To support our publishing, please consider donating at{' '}
				<a
					style={{ textDecoration: 'underline', color: '#40DCA5' }}
					href='https://www.buymeacoffee.com/eacc.quest'
					target='_blank'>
					BuyMeACoffee
				</a>
				.
			</p>
			<p>MIT License — {new Date().getFullYear()}</p>
		</div>
	</Footer>
)

export default async function RootLayout({ children }) {
	return (
		<html
			// Not required, but good for SEO
			lang='en'
			// Required to be set
			dir='ltr'
			// Suggested by `next-themes` package https://github.com/pacocoursey/next-themes#with-app
			suppressHydrationWarning>
			<Head
			// ... Your additional head options
			>
				<title>eacc.quest</title>
				<meta
					name='description'
					content='eacc.quest is built by the community, for humanity.'
				/>
				<link
					rel='alternate'
					type='application/rss+xml'
					title='eacc.quest RSS Feed'
					href='/rss'
				/>
				{/* Your additional tags should be passed as `children` of `<Head>` element */}
			</Head>
			<body>
				<Layout
					navbar={navbar}
					pageMap={await getPageMap()}
					docsRepositoryBase='https://github.com/baranbbr/eacc-quest/tree/main'
					footer={footer}>
					{children}
				</Layout>
			</body>
		</html>
	)
}
