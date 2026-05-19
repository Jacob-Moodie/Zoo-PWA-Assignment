const webPush = require("web-push");

const pushSub = {"endpoint":"https://fcm.googleapis.com/fcm/send/dGf0GM_k448:APA91bE7o3ou2Gor11rWlwLOLUkxKdD7CDTa0LayUofx-uA47GBQlUKCy21bU9kinN-ZdPhCjkix29xc5M7NvOfxJOCg1r40iFjezyMFxhAALpCQZY2_ztjn8gd-Bdj4VMf4sPierZo5","expirationTime":null,"keys":{"p256dh":"BNkrdGCCi6vJobjNdRg6mwUsrXYKi0BgwallEx3APGg7NlYFntjngsrb8wcAh2NOOkOnaWXtion-QS3_vreiKvY","auth":"Tuog8iG1V3u33hDbryZL-w"}};

webPush.setVapidDetails(
    "mailto:jacobmoodie@live.com",
    "BH5-3cg_ybaNr9Dmfcl3Zgvr1iYkNDckhizUbqFDvingh78gYqoZsz4rMN8t38hn1ALtVFqQtwTXCut6Yhy9ljU",
    "jNxPP2vcQu8jadYtuY2GIr6qiD0j3AR_JRFWXXghPXs"
);

const options = {
    TTL: 60
};

const payload = "index.html";

webPush.sendNotification(pushSub, payload, options);