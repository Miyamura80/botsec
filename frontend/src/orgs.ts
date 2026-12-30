import blackHat from "./assets/orgs/black-hat.webp";
import bt6 from "./assets/orgs/bt6.webp";
import bugcrowd from "./assets/orgs/bugcrowd.webp";
import criticalThinking from "./assets/orgs/critical-thinking.webp";
import defCon from "./assets/orgs/def-con.webp";
import dropbox from "./assets/orgs/dropbox.svg";
import hackerOne from "./assets/orgs/hackerone.svg";
import lakera from "./assets/orgs/lakera.webp";
import owasp from "./assets/orgs/owasp.svg";
import oxford from "./assets/orgs/oxford.webp";
import remoteThreat from "./assets/orgs/remotethreat.webp";
import thinkAwesome from "./assets/orgs/thinkawesome.webp";
import wayve from "./assets/orgs/wayve.webp";
import zenity from "./assets/orgs/zenity.webp";

/** Square marks of the organisations contributors belong to. */
export const ORGS = {
    blackHat: { name: "Black Hat", src: blackHat },
    bt6: { name: "BT6", src: bt6 },
    bugcrowd: { name: "Bugcrowd", src: bugcrowd },
    criticalThinking: { name: "Critical Thinking Bug Bounty Podcast", src: criticalThinking },
    defCon: { name: "DEF CON", src: defCon },
    dropbox: { name: "Dropbox", src: dropbox },
    hackerOne: { name: "HackerOne", src: hackerOne },
    lakera: { name: "Lakera", src: lakera },
    owasp: { name: "OWASP", src: owasp },
    oxford: { name: "University of Oxford", src: oxford },
    remoteThreat: { name: "RemoteThreat", src: remoteThreat },
    thinkAwesome: { name: "thinkAwesome", src: thinkAwesome },
    wayve: { name: "Wayve", src: wayve },
    zenity: { name: "Zenity", src: zenity },
};

export type OrgName = keyof typeof ORGS;
