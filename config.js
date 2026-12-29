// Broker connection for the dashboard (EMQX Serverless, MQTT over secure
// WebSocket: port 8084, path /mqtt).
//
// Everything in this file is visible to anyone who opens the page, so use a
// broker user whose permissions only cover the aquarium/# topics (EMQX
// console → Access Control → Authorization), not an admin account.
// Fill in the username and password you created in the EMQX console.
window.AQUARIUM_CONFIG = {
    mqtt: {
        host: "k3c861e3.aka.ap-southeast-1.emqxsl.com",
        port: 8084,
        protocol: "wss",
        path: "/mqtt",
        username: "Aqua_web",
        password: "sdey123a"
    }
};
