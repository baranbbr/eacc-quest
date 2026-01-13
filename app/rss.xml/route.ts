import { getPageMap } from 'nextra/page-map'
import { NextResponse } from 'next/server'

export async function GET() {
	const pageMap = await getPageMap()

	const flattenPages = (pages: any[], result: any[] = []) => {
		for (const page of pages) {
			if (page.kind === 'Folder') {
				flattenPages(page.children, result)
			} else if (page.kind === 'MdxPage') {
				result.push(page)
			}
		}
		return result
	}

	const pages = flattenPages(pageMap)
		.filter((page) => {
			if (page.route === '/' || !page.frontMatter?.date) return false
			const date = new Date(page.frontMatter.date)
			return !isNaN(date.getTime())
		})
		.sort((a, b) => {
			return (
				new Date(b.frontMatter.date).getTime() -
				new Date(a.frontMatter.date).getTime()
			)
		})

	const baseUrl = 'https://eacc.quest'
	const lastBuildDate = new Date().toUTCString()

	const items = pages
		.map((page) => {
			const url = `${baseUrl}${page.route}`
			const title = page.frontMatter.title || page.name
			const description = page.frontMatter.description || ''
			const date = new Date(page.frontMatter.date).toUTCString()

			return `
    <item>
      <title>${title}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${date}</pubDate>
      <description>${description}</description>
    </item>`
		})
		.join('')

	const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2008/Atom">
<channel>
  <title>eacc.quest</title>
  <link>${baseUrl}</link>
  <description>eacc.quest built by the community, for humanity.</description>
  <language>en-us</language>
  <lastBuildDate>${lastBuildDate}</lastBuildDate>
  <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
  ${items}
</channel>
</rss>`

	return new NextResponse(rss, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 's-maxage=3600, stale-while-revalidate',
		},
	})
}
