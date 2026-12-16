const { feedHtml } = require("./src/lib/reading-blocks")

module.exports = {
  siteMetadata: {
    title: "Roshan Gautam",
    description:
      "I lead engineering teams at LinkedIn. I also build things for fun. Explore my software projects and writing on engineering, developer tools, and AI.",
    image: "/hotkeys/social.jpg",
    author: {
      name: `Roshan Gautam`,
      summary: ``,
    },
    siteUrl: `https://roshangautam.com/`,
    social: {
      twitter: `roshangautam`,
      linkedin: `roshangautam`,
      github: `roshangautam`,
    },
  },
  plugins: [
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/blog`,
        name: `blog`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 704,
            },
          },
          {
            resolve: `gatsby-remark-responsive-iframe`,
            options: {
              wrapperStyle: `margin-bottom: 1.0725rem`,
            },
          },
          {
            resolve: "gatsby-remark-prismjs",
            options: {
              aliases: { sbtshell: "bash", sh: "bash", yml: "yaml" },
              noInlineHighlight: true,
            },
          },
          `gatsby-remark-copy-linked-files`,
          `gatsby-remark-smartypants`,
        ],
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
                site_url: siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            title: "Roshan Gautam • Writing",
            serialize: ({ query: { site, allMarkdownRemark } }) => {
              return allMarkdownRemark.nodes.map(node => {
                const url = new URL(node.fields.slug, site.siteMetadata.siteUrl)
                  .href
                return {
                  ...node.frontmatter,
                  description: node.excerpt,
                  url,
                  guid: url,
                  custom_elements: [
                    { "content:encoded": feedHtml(node.html, url) },
                  ],
                }
              })
            },
            query: `
              {
                allMarkdownRemark(
                  sort: { frontmatter: { date: DESC } }
                ) {
                  nodes {
                    excerpt
                    html
                    fields {
                      slug
                    }
                    frontmatter {
                      title
                      date
                    }
                  }
                }
              }
            `,
            output: "/rss.xml",
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Roshan Gautam`,
        short_name: `RG/04`,
        start_url: `/`,
        background_color: `#f6f6f3`,
        theme_color: `#f6f6f3`,
        display: `minimal-ui`,
        icon: `src/images/gatsby-icon.png`,
        // File extensions stay visible to the offline image cache.
        cache_busting_mode: "name",
      },
    },
    `gatsby-plugin-gatsby-cloud`,
    `gatsby-plugin-offline`,
  ],
}
