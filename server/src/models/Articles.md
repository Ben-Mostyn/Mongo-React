## Articles

This is an explanation for each item in the Articles Schema so they can be used correctly

Title: title of article

author: who wrote it

slug: This is the unique identifier. This will be used to search for an article in the DB.
When the user clicks the article, it will push this item into the url params
It will also send of a GET to retrieve this article

excerpt: Short summary/preview of the article

status: Allows to keep something in draft to see it live without publishing

coverImage: main image for article

content: Allows me to make each article unique

    type: what type the block is. Examples: Heading, Paragraph, List, Image etc 

    text: If there is text here is where it will go

    level: Used for headings to create h1 h2 h3 etc

    url: Image url
    alt: image alt
    caption: Image caption

    images: For adding multiple images for things like Carousels

    Items: This is for lists i.e.
        {
            type: 'List',
            items: [
                'milk',
                'honey',
                'bread'
            ]
        }

    Source: quotes or references