# Image Processing API

## Scripts
`npm install` - Install dependencies
`npm run build` - Compile TypeScript
`npm start` - Start server
`npm run test` - Run tests
`npm run lint` - Run ESLint
`npm run format` - Run Prettier

## Endpoint
http://localhost:3000/api/images?filename=testImage.jpg&width=200&height=200

## Caching
First request: image is resized and saved to `images/thumb/`
Next requests: image is loaded directly from `images/thumb/`
To test caching: delete images in `images/thumb/` and access endpoint again

## Images
Add images to `images/full/`
Resized images saved in `images/thumb/`
## Resources
Express Documentation(https://expressjs.com/)
sharp Documentation(https://sharp.pixelplumbing.com/)
Node.js File System(https://nodejs.org/api/fs.html)
Jasmine Documentation(https://jasmine.github.io/)