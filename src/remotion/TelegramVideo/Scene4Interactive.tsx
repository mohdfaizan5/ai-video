import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { TELEGRAM_COLORS } from "./constants";
import { Marquee } from "../../components/magicui/marquee";

const reviews = [
  {
    name: "Alex",
    username: "@alex",
    body: "The @meeting_bot completely handles our daily standups now. Crazy fast.",
    img: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
  },
  {
    name: "Sarah",
    username: "@sarah",
    body: "Auto-translations inside groups with /translate. Absolute game changer.",
    img: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  },
  {
    name: "Mike Director",
    username: "@mike_dir",
    body: "I connected our CRM to @sales_tracker. The team closes deals 3x faster.",
    img: "https://i.pravatar.cc/150?u=a04258114e29026702d",
  },
  {
    name: "Elena",
    username: "@elenarx",
    body: "Just tried /summarize on a 3 hour long podcast link. Pure magic.",
    img: "https://i.pravatar.cc/150?u=a048581f4e29026701d",
  },
  {
    name: "Jenny",
    username: "@jenny",
    body: "Payment bot integration is so seamless for our community subscriptions.",
    img: "https://i.pravatar.cc/150?u=a042581f4e29026704b",
  },
  {
    name: "David",
    username: "@david_ux",
    body: "Used to hate booking meetings. Now I just ping the bot and it's done.",
    img: "https://i.pravatar.cc/150?u=a04258a2462d826712d",
  },
];

const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string;
  name: string;
  username: string;
  body: string;
}) => {
  return (
    <figure
      style={{
        display: "flex",
        width: "450px",
        cursor: "pointer",
        overflow: "hidden",
        borderRadius: "24px",
        border: `2px solid ${TELEGRAM_COLORS.bgDark}10`,
        padding: "30px",
        flexDirection: "column",
        backgroundColor: TELEGRAM_COLORS.primary,
        gap: "16px",
        paddingBottom: "10px",

      }}
      className="bg-orange-200/90 backdrop-blur-sm"
    >
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "16px" }}>
        <Img
          style={{ borderRadius: "50%" }}
          width="64"
          height="64"
          alt=""
          src={img}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <figcaption style={{ fontSize: "28px", fontWeight: 600, color: TELEGRAM_COLORS.white, fontFamily: "'Inter Tight', sans-serif" }}>
            {name}
          </figcaption>
          <p style={{ fontSize: "22px", fontWeight: 400, color: TELEGRAM_COLORS.white + "99", margin: 0, fontFamily: "'Inter Tight', sans-serif" }}>{username}</p>
        </div>
      </div>
      <blockquote style={{ marginTop: "2px", fontSize: "26px", color: TELEGRAM_COLORS.white, fontFamily: "'Inter Tight', sans-serif", lineHeight: 1.2 }}>{body}</blockquote>
    </figure>
  );
};

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

export const Scene4Interactive: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TELEGRAM_COLORS.bgDark,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1
        style={{
          color: TELEGRAM_COLORS.bgLight,
          fontSize: "80px",
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 500,
          marginBottom: "50px",
        }}
      >
        Loved by teams
      </h1>
      <div style={{ position: "relative", display: "flex", height: "500px", width: "100%", flexDirection: "column", gap: "20px", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <Marquee pauseOnHover className="[--duration:20s]" speed={5}>
          {firstRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover repeat={10} className="[--duration:20s]" speed={4}>
          {secondRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
      </div>
    </AbsoluteFill>
  );
};
