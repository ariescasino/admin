# ic-header-generator
## Installation::
  npm install
## Usage:
  npm run server

## V2 Example:
  const Generator = require("../lib/generator/index.js");
  const generator = new Generator();
  generator.setRequestBodyString('{"agent":"' + agent + '",'  + '"player":"' + player + '"' + '}');
  generator.getAuthorizationHeader();
## Options:
  httpMethod: String 'POST'|'GET'|'PUT'
  contentType: String
  requestBodyString:String
  path: String
  operatorId: String
  allbetApiKey:String
## Method:
  getConfig: Function
  getAuthorizationHeader: Function