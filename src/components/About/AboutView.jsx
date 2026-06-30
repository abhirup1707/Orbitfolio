import { Html } from "@react-three/drei";
import ProfileRing from "./ProfileRing";

export default function AboutView() {
  const mobile = window.innerWidth < 768;
  return (
    <>
        

      {/* Main UI */}
<Html
  center
  transform
  distanceFactor={mobile ? 5 : 8}
>
        <div
          style={{
width: mobile ? "95vw" : "950px",
display: "flex",
flexDirection: mobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "40px",
            color: "white",
            fontFamily: "Poppins",
          }}
        >
          {/* LEFT */}
          <div
            style={{
              width: mobile ? "100%" : "40%",
              textAlign: "center",
            }}
          >
            <img
              src="/profile.jpg"
              alt="Abhirup"
              style={{
width: mobile ? "140px" : "220px",
height: mobile ? "140px" : "220px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid #4FC3F7",
                boxShadow: "0 0 35px #4FC3F7",
              }}
            />

            <h1
              style={{
                marginTop: "20px",
                fontSize: mobile ? "26px" : "34px",
              }}
            >
              Abhirup Chakrabarti
            </h1>

            <h3
              style={{
                color: "#7DD3FC",
                fontWeight: "500",
              }}
            >
              B.Sc Mathematics
            </h3>

            <p
              style={{
                marginTop: "10px",
                color: "#DDD",
                fontSize: "18px",
              }}
            >
              Full Stack Developer • AI Enthusiast
            </p>
          </div>

          {/* RIGHT */}
          <div
            style={{
              width: mobile ? "100%" : "60%",
padding: mobile ? "22px" : "35px",
              background: "rgba(20,20,35,.72)",
              backdropFilter: "blur(18px)",
              border: "1px solid rgba(255,255,255,.15)",
              borderRadius: "25px",
              
            }}
          >
            <h2
              style={{
                color: "#4FC3F7",
                marginBottom: "20px",
              }}
            >
              ABOUT ME
            </h2>

            <p
              style={{
                lineHeight: "1.8",
                fontSize: mobile ? "15px" : "17px",
              }}
            >
              Hi! 👋 I'm <b>Abhirup Chakrabarti</b>.
              <br />
              <br />
              I'm currently pursuing a Bachelor's degree in
              Mathematics while actively exploring Web
              Development, Artificial Intelligence and Full
              Stack technologies.
              <br />
              <br />
              I enjoy transforming ideas into interactive
              applications that combine creativity with
              technology.
              <br />
              <br />
              My goal is to become a Software Engineer and
              continuously build impactful products while
              learning new technologies.
            </p>

            <hr
              style={{
                margin: "25px 0",
                opacity: ".2",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
              }}
            >
              <InfoCard
                title="👨 Who I Am"
                text="Creative developer passionate about solving real-world problems."
              />

              <InfoCard
                title="🎯 Career Goal"
                text="Become a Software Engineer specializing in AI and Full Stack Development."
              />

              <InfoCard
                title="❤️ Interests"
                text="Cricket • Football • Coding • AI • Mathematics • Space"
              />

              <InfoCard
                title="⚡ Fun Facts"
                text="Built Orbitfolio from scratch and enjoy experimenting with unique project ideas."
              />
            </div>
          </div>
        </div>
      </Html>
    </>
  );
}

function InfoCard({ title, text }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,.05)",
        border: "1px solid rgba(255,255,255,.08)",
        borderRadius: "18px",
        padding: "18px",
      }}
    >
      <h3
        style={{
          color: "#4FC3F7",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: "15px",
          color: "#DDD",
          lineHeight: "1.5",
        }}
      >
        {text}
      </p>
    </div>
  );
}