import Image from "next/image";
import styles from "./about-team.module.css";
import auliaPhoto from "../../product/image about us/Aulia Choiriyah.jpeg";
import aulanabeelPhoto from "../../product/image about us/Muhammad Aulanabeel Filardhi.jpeg";
import haziqPhoto from "../../product/image about us/Haziq Adam Wahyudi Mochtar.jpeg";
import naylaPhoto from "../../product/image about us/Nayla Fati Anjani.jpeg";
import ravanaPhoto from "../../product/image about us/Ravana Putri Yuano.jpeg";

const teamMembers = [
  {
    name: "Muhammad Aulanabeel Filardhi",
    role: "Scrum Master",
    description: "Mengatur alur kerja tim, mengoordinasikan setiap tahapan pengembangan, serta memastikan proses pengerjaan berjalan sesuai target.",
    photo: aulanabeelPhoto,
  },
  {
    name: "Aulia Choiriyah",
    role: "System Analyst",
    description: "Menganalisis kebutuhan pengguna dan menerjemahkannya ke dalam rancangan sistem, fitur, serta alur data aplikasi.",
    photo: auliaPhoto,
  },
  {
    name: "Nayla Fati Anjani",
    role: "UI/UX Designer",
    description: "Merancang tampilan dan pengalaman pengguna agar aplikasi mudah dipahami, nyaman digunakan, serta memiliki alur navigasi yang intuitif.",
    photo: naylaPhoto,
  },
  {
    name: "Haziq Adam Wahyudi Mochtar",
    role: "Developer (Vibe Coder)",
    description: "Mengembangkan aplikasi berdasarkan rancangan yang telah dibuat, mengimplementasikan fitur, serta memastikan kode berjalan dengan baik.",
    photo: haziqPhoto,
  },
  {
    name: "Ravana Putri Yuano",
    role: "Quality Assurance (QA) / Tester",
    description: "Melakukan pengujian terhadap fitur aplikasi, mengidentifikasi kesalahan atau kendala, serta memastikan aplikasi berfungsi sesuai kebutuhan dan memberikan pengalaman penggunaan yang baik.",
    photo: ravanaPhoto,
  },
];

export function AboutTeam() {
  return (
    <ul className={styles.teamGrid} aria-label="Anggota tim FlexiPay">
      {teamMembers.map((member) => (
        <li className={styles.teamItem} key={member.name}>
          <article className={styles.card}>
            <div className={styles.photoFrame}>
              <Image
                alt={`Foto ${member.name}`}
                className={styles.photo}
                fill
                sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 33vw"
                src={member.photo}
              />
            </div>
            <div className={styles.details}>
              <h3>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
              <p className={styles.description}>{member.description}</p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
