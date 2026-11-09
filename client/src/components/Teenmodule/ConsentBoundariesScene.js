
import React, { useState } from "react";

const h = React.createElement;

export default function ConsentBoundariesScene() {
  const [active, setActive] = useState("online");

  const situations = {
    online: {
      title: "The Online Friend",
      emoji: "💬",
      color: "#FFE3E3",
      heading: "Notice the warning signs",
      signs: [
        "Excessive flattery",
        "Asking you to move to private chats",
        "Telling you to keep secrets",
      ],
      response: "You can stop replying, block the person and tell a trusted adult.",
      action: "🛡️ Protect your privacy",
    },
    pressure: {
      title: "Peer Pressure",
      emoji: "👥",
      color: "#FFF0D6",
      heading: "Your boundaries matter",
      signs: [
        "Demanding your password",
        "Controlling who you talk to",
        "Making you feel guilty for saying no",
      ],
      response: "Say what you are comfortable with. A healthy relationship respects your no.",
      action: "✋ Say no confidently",
    },
    friend: {
      title: "A Friend Needs Help",
      emoji: "🤝",
      color: "#E0F5E9",
      heading: "Be a safe person",
      signs: [
        "Listen without judging",
        "Never blame your friend",
        "Don't promise total secrecy",
      ],
      response: "Believe them, say it is not their fault and help them reach a trusted adult.",
      action: "💛 Offer support",
    },
  };

  const selected = situations[active];

  return h(
    "div",
    {
      className: "card tint-mint",
      style: {
        padding: "2rem",
        borderRadius: "13px",
      },
    },

    // Header
    h(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
          marginBottom: "0.75rem",
        },
      },
      h("b", null, "Interactive Scene: The Boundary Shield"),
      h("span", { className: "chip light" }, "🛡️ Your safety matters")
    ),

    // Main illustration
    h(
      "svg",
      {
        viewBox: "0 0 400 190",
        width: "100%",
        height: "185",
        role: "img",
        "aria-label": "A young person protected by a shield of personal boundaries",
        style: {
          background: "#FFFFFF",
          borderRadius: "10px",
          display: "block",
          marginBottom: "0.8rem",
        },
      },

      // Connecting lines
      h("line", {
        x1: 200, y1: 95, x2: 75, y2: 45,
        stroke: "#C9C3DC", strokeWidth: 2,
      }),
      h("line", {
        x1: 200, y1: 95, x2: 325, y2: 45,
        stroke: "#C9C3DC", strokeWidth: 2,
      }),
      h("line", {
        x1: 200, y1: 95, x2: 200, y2: 165,
        stroke: "#C9C3DC", strokeWidth: 2,
      }),

      // Online friend
      h("g", { transform: "translate(75,45)" },
        h("circle", {
          r: 27,
          fill: active === "online" ? "#FFD6D6" : "#F0EDFA",
          stroke: "#24204A",
          strokeWidth: 2,
        }),
        h("text", {
          textAnchor: "middle",
          y: 6,
          fontSize: 19,
        }, "💬"),
        h("text", {
          textAnchor: "middle",
          y: 43,
          fontSize: 10,
          fontWeight: "bold",
          fill: "#24204A",
        }, "Online Friend")
      ),

      // Peer pressure
      h("g", { transform: "translate(325,45)" },
        h("circle", {
          r: 27,
          fill: active === "pressure" ? "#FFE4B8" : "#F0EDFA",
          stroke: "#24204A",
          strokeWidth: 2,
        }),
        h("text", {
          textAnchor: "middle",
          y: 6,
          fontSize: 19,
        }, "👥"),
        h("text", {
          textAnchor: "middle",
          y: 43,
          fontSize: 10,
          fontWeight: "bold",
          fill: "#24204A",
        }, "Peer Pressure")
      ),

      // Friend needs help
      h("g", { transform: "translate(200,165)" },
        h("circle", {
          r: 23,
          fill: active === "friend" ? "#D6F5E3" : "#F0EDFA",
          stroke: "#24204A",
          strokeWidth: 2,
        }),
        h("text", {
          textAnchor: "middle",
          y: 6,
          fontSize: 18,
        }, "🤝")
      ),
      h("text", {
        x: 200,
        y: 193,
        textAnchor: "middle",
        fontSize: 9,
        fontWeight: "bold",
        fill: "#24204A",
      }, "Friend Needs Help"),

      // Central shield
      h("g", { transform: "translate(200,92)" },
        h("path", {
          d: "M0 -36 L31 -24 L28 8 Q22 30 0 39 Q-22 30 -28 8 L-31 -24 Z",
          fill: "#D9F5E7",
          stroke: "#24204A",
          strokeWidth: 3,
        }),
        h("text", {
          x: 0,
          y: 5,
          textAnchor: "middle",
          fontSize: 22,
        }, "🛡️"),
        h("text", {
          x: 0,
          y: 56,
          textAnchor: "middle",
          fontSize: 9,
          fontWeight: "bold",
          fill: "#24204A",
        }, "YOUR BOUNDARIES")
      )
    ),

    // Situation selector
    h(
      "p",
      {
        style: {
          fontWeight: "bold",
          marginBottom: "0.5rem",
          fontSize: "0.9rem",
        },
      },
      "Explore a situation:"
    ),

    h(
      "div",
      {
        className: "btnrow",
        style: {
          display: "flex",
          flexWrap: "wrap",
          gap: "0.4rem",
        },
      },
      ...Object.entries(situations).map(([key, item]) =>
        h(
          "button",
          {
            key,
            type: "button",
            className: `btn sm ${active === key ? "" : "ghost"}`,
            onClick: () => setActive(key),
          },
          `${item.emoji} ${item.title}`
        )
      )
    ),

    // Selected situation information
    h(
      "div",
      {
        style: {
          marginTop: "0.85rem",
          padding: "0.85rem",
          background: selected.color,
          borderRadius: "10px",
          color: "#24204A",
        },
      },

      h("b", null, selected.heading),

      h(
        "ul",
        {
          style: {
            paddingLeft: "1.2rem",
            margin: "0.6rem 0",
            fontSize: "0.85rem",
          },
        },
        ...selected.signs.map((sign, index) =>
          h("li", { key: index, style: { marginBottom: "0.3rem" } }, sign)
        )
      ),

      h(
        "div",
        {
          style: {
            background: "#FFFFFF",
            padding: "0.7rem",
            borderRadius: "8px",
            fontSize: "0.85rem",
            marginTop: "0.5rem",
          },
        },
        h("b", null, selected.action),
        h("p", {
          style: { margin: "0.35rem 0 0" },
        }, selected.response)
      )
    ),

    // Help information
    h(
      "div",
      {
        style: {
          marginTop: "0.8rem",
          padding: "0.75rem",
          borderRadius: "10px",
          background: "#24204A",
          color: "#FFFFFF",
          textAlign: "center",
        },
      },
      h("div", { style: { fontSize: "1.1rem" } }, "💛 You are not alone"),
      h("div", {
        style: { fontSize: "0.85rem", marginTop: "0.3rem" },
      }, "You can always ask a trusted adult for help."),
      h("b", {
        style: { display: "block", marginTop: "0.4rem", fontSize: "1.05rem" },
      }, "Childline: 1098")
    )
  );
}
