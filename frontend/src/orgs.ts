import bt6 from "./assets/orgs/bt6.webp";
import defCon from "./assets/orgs/def-con.webp";
import dropbox from "./assets/orgs/dropbox.svg";
import lakera from "./assets/orgs/lakera.webp";
import owasp from "./assets/orgs/owasp.svg";
import remoteThreat from "./assets/orgs/remotethreat.webp";
import thinkAwesome from "./assets/orgs/thinkawesome.webp";
import zenity from "./assets/orgs/zenity.webp";

/** Square marks of the organisations contributors belong to. */
export const ORGS = {
    bt6: { name: "BT6", src: bt6 },
    defCon: { name: "DEF CON", src: defCon },
    dropbox: { name: "Dropbox", src: dropbox },
    lakera: { name: "Lakera", src: lakera },
    owasp: { name: "OWASP", src: owasp },
    remoteThreat: { name: "RemoteThreat", src: remoteThreat },
    thinkAwesome: { name: "thinkAwesome", src: thinkAwesome },
    zenity: { name: "Zenity", src: zenity },
};

export type OrgName = keyof typeof ORGS;
