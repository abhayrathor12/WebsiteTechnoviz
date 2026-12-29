// Blog authors. A post whose "author" (set in the blog admin) matches a name here gets a byline
// with photo, an author box under the article and Person structured data for Google.
// Used by both the page (src/singlepages/blogsinglepage.tsx) and the server HTML (api/render.js).
// To add an author: add an entry below (photo goes in public/team/, square, about 400×400).

export const AUTHORS = {
  "kapil khurana": {
    name: "Kapil Khurana",
    role: "Founder & Director",
    image: "/team/kapil-khurana.jpg",
    bio:
      "Kapil Khurana is the Founder & Director of Technoviz Automation and a SIRI Certified Assessor (CSA), certified through IIT Delhi. He has more than 25 years of experience in industrial automation, smart manufacturing and digital transformation, and is the author of the book \u201cDigital Revolution: Industry 4.0 & IIoT\u201d.",
    // Official profiles (e.g. LinkedIn), shown as links and given to Google
    profiles: [],
  },
};

/** The author profile for a post's author name, or null (then the plain name is shown) */
export const getAuthor = (name) => AUTHORS[String(name || "").trim().toLowerCase()] || null;
