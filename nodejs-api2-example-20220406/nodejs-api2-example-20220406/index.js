const axios = require('axios');
const CryptoJS = require("crypto-js");
const gencore = {
    getAuthorizationHeader: function(config) {
        //httpMethod, contentMD5, contentType, requestTime, path, key, operatorId
        // Construct string to sign
        var stringToSign
            = config.httpMethod + "\n"
            + gencore.getMD5Hash() + "\n"
            + config.contentType + "\n"
            + config.requestTime + "\n"
            + config.path;

        // Get decoded key
        var decodedKey = CryptoJS.enc.Base64.parse(config.key);

        // Compute HMAC-SHA1 on stringToSign
        var encrypted = CryptoJS.HmacSHA1(stringToSign, decodedKey);

        // Encode (Base64) HMAC SHA1 to generate signature
        var sign = CryptoJS.enc.Base64.stringify(encrypted);

        // Construct authorization header
        var ah = "AB" + " " + config.operatorId + ":" + sign;

        // Construct and return authorization header
        return ah;
    },

    getMD5Hash: function(data = config.requestBodyString){
        if (data) {
            // Generate content-md5
            var hash = CryptoJS.MD5(data);
            var contentMD5 = hash.toString(CryptoJS.enc.Base64);

            // Return signature
            return contentMD5;
        } else {
            return "";
        }
    },

    getDateTime: function() {

        var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
        var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        var currentTime = new Date();

        var date =
            days[currentTime.getUTCDay()] + ", " +
            ("0" + currentTime.getUTCDate()).slice(-2) + " " +
            months[currentTime.getUTCMonth()] + " " +
            currentTime.getUTCFullYear() + " " +
            ("0" + currentTime.getUTCHours()).slice(-2) + ":" +
            ("0" + currentTime.getUTCMinutes()).slice(-2) + ":" +
            ("0" + currentTime.getUTCSeconds()).slice(-2) + " " +
            "UTC"
            ;

        return date;
    }
}


const config = {
  httpMethod:'POST',
  contentType:'application/json; charset=UTF-8',
  requestTime:gencore.getDateTime(),
  //Please replace with your API Key
  key:'iu96k2EBx3vTqC9EfiJI3Irna38OhRrZt7sd30A/L+HOfhr/BZKC5pVPbwJ8QQcEJDjr2uS9GRrJFAuzcw62aA==',
  //Please replace with your Operator ID
  operatorId:'1017203',
  //Build the request parameters according to the API documentation
  requestBodyString:'{"agent":"mw2tta"}',
  //Please replace with correct url. The different solution or environment you choose will have different api URL
  apiUrl:'https://mw2.apidemo.net:8443',
  path:'/GetAgentHandicaps'
};


let httpConfig = {
  method: 'POST',
  url: config.apiUrl+config.path,
  headers: {
  	'Authorization':gencore.getAuthorizationHeader(config),
  	'content-type': config.contentType,
  	'content-MD5': gencore.getMD5Hash(),
  	'date': config.requestTime
  },
  data:config.requestBodyString,
  responseType: 'json'
}
console.log(httpConfig)

axios(httpConfig).then(function ({data}) {
  console.log('Success ' + JSON.stringify(data))
})
.catch(function (error) {
  console.log('Error :' + error.message)
  console.log('Error Info:' + JSON.stringify(error.response.data))
})
