# JCI Malaysia prototype

A mobile-first, front-end-only reverse-engineering prototype of the JCI Malaysia app seen in the supplied recording. It is designed to run without a member account or backend.

## Run it

Open `index.html` directly in a browser, or serve this folder with any static-file server. For example:

```powershell
npx serve .
```

## Navigation (v2)

Bottom bar: **Home · Events · Directory · Digital ID · More**. Shop and Cart were removed from the bottom bar; the shop now lives under More → JCIM Shop, and the cart is reached from inside the shop.

## Included flows

- Home: featured events carousel with Register buttons, "Your next event", 4 quick actions (My Events, Digital ID, Find Partners, Contact Us), events open for registration
- Events: All / My Events switch, category tabs, search, filter sheet, event details, ticket selection and registration
- Business Directory: industry and region chips, member cards showing what each member offers and is looking for, one-tap WhatsApp / Call / Email
- Digital ID: membership card with check-in code
- More: profile, National President's message and Area overview (moved from Home), My JCI, JCIM Shop, settings
This is a visual/interaction prototype only: no production API, authentication, payment, personal-data storage, or real registration is connected.
