import {
    FaReact, FaNodeJs, FaFigma, FaHtml5, FaCss3Alt, FaJs, FaPython,
    FaDocker, FaAws, FaWordpress, FaShopify, FaWix, FaVuejs, FaLaravel,
    FaAndroid, FaAppStoreIos, FaSwift, FaUnity, FaJava, FaDatabase, FaCloud, FaGamepad, FaMobileAlt, FaDesktop, FaServer, FaCode,
    FaLinux, FaWindows, FaCube
} from "react-icons/fa";
import {
    SiNextdotjs, SiTailwindcss, SiGreensock, SiTypescript, SiFramer, SiMongodb,
    SiPostgresql, SiGraphql, SiRedis, SiExpress, SiWebflow, SiFlutter,
    SiKotlin, SiDart, SiMysql, SiFirebase, SiUnrealengine, SiJenkins,
    SiKubernetes, SiGooglecloud, SiNginx, SiGradle, SiAzuredevops, SiOracle, SiHeroku, SiApache,
    SiAdobephotoshop, SiAdobeillustrator, SiAdobeaftereffects, SiAdobepremierepro, SiAdobeindesign, SiCanva,
    SiIonic, SiApachecordova,
    SiGodotengine, SiCryengine, SiCplusplus,
    SiSqlite, SiMariadb, SiAmazondynamodb, SiApachecassandra,
    SiDigitalocean, SiVercel, SiNetlify, SiGitlab, SiCircleci, SiTravisci, SiAnsible, SiTerraform, SiPrometheus, SiGrafana,
    SiRedux, SiMobx
} from "react-icons/si";
import { MdArchitecture, MdDesignServices, MdDataObject, MdCloudQueue, MdGames } from "react-icons/md";
import { VscAzureDevops } from "react-icons/vsc";
import { TbBrandCSharp, TbBrandXamarin } from "react-icons/tb";

export const techCategories = [
    {
        id: "design",
        label: "Design",
        sections: [
            {
                title: "Design Tools",
                techs: [
                    { name: "Figma", icon: <FaFigma />, color: "#F24E1E" },
                    { name: "Photoshop", icon: <SiAdobephotoshop />, color: "#31A8FF" },
                    { name: "Illustrator", icon: <SiAdobeillustrator />, color: "#FF9A00" },
                    { name: "InDesign", icon: <SiAdobeindesign />, color: "#FF3366" },
                    { name: "Canva", icon: <SiCanva />, color: "#00C4CC" },
                ]
            },
            {
                title: "Motion & Video",
                techs: [
                    { name: "After Effects", icon: <SiAdobeaftereffects />, color: "#9999FF" },
                    { name: "Premiere Pro", icon: <SiAdobepremierepro />, color: "#9999FF" },
                    { name: "GSAP", icon: <SiGreensock />, color: "#88CE02" },
                    { name: "Framer", icon: <SiFramer />, color: "#0055FF" },
                ]
            }
        ]
    },
    {
        id: "mobile",
        label: "Mobile Apps",
        sections: [
            {
                title: "iOS",
                techs: [
                    { name: "Swift", icon: <FaSwift />, color: "#F05138" },
                    { name: "UI Kit", icon: <FaAppStoreIos />, color: "#000000" },
                    { name: "RxSwift", icon: <FaCode />, color: "#B7178C" },
                    { name: "Combine", icon: <FaAppStoreIos />, color: "#000000" },
                    { name: "MVVM", icon: <MdArchitecture />, color: "#4BC51D" },
                    { name: "Alomofire", icon: <FaSwift />, color: "#F05138" },
                    { name: "Core Data", icon: <FaDatabase />, color: "#4285F4" },
                ]
            },
            {
                title: "Android",
                techs: [
                    { name: "Kotlin", icon: <SiKotlin />, color: "#7F52FF" },
                    { name: "MVVM", icon: <MdArchitecture />, color: "#4BC51D" },
                    { name: "RxJava", icon: <FaJava />, color: "#B07219" },
                    { name: "Java", icon: <FaJava />, color: "#007396" },
                    { name: "Retrofit", icon: <MdDataObject />, color: "#3DDC84" },
                    { name: "Jetpack", icon: <FaAndroid />, color: "#3DDC84" },
                ]
            }
        ]
    },
    {
        id: "web",
        label: "Web Platforms",
        sections: [
            {
                title: "Frontend",
                techs: [
                    { name: "React.js", icon: <FaReact />, color: "#61DAFB" },
                    { name: "Next.js", icon: <SiNextdotjs />, color: "#000000" },
                    { name: "Vue.js", icon: <FaVuejs />, color: "#4FC08D" },
                    { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
                    { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
                    { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
                    { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
                    { name: "Tailwind", icon: <SiTailwindcss />, color: "#38B2AC" },
                ]
            },
            {
                title: "Backend",
                techs: [
                    { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
                    { name: "Python", icon: <FaPython />, color: "#3776AB" },
                    { name: "Laravel", icon: <FaLaravel />, color: "#FF2D20" },
                    { name: "Express", icon: <SiExpress />, color: "#000000" },
                ]
            },
            {
                title: "CMS",
                techs: [
                    { name: "WordPress", icon: <FaWordpress />, color: "#21759B" },
                    { name: "Shopify", icon: <FaShopify />, color: "#96BF48" },
                    { name: "Webflow", icon: <SiWebflow />, color: "#4353FF" },
                    { name: "Wix", icon: <FaWix />, color: "#0C6EFC" },
                ]
            }
        ]
    },
    {
        id: "cross",
        label: "Cross Platforms",
        sections: [
            {
                title: "React Native",
                techs: [
                    { name: "React Native", icon: <FaReact />, color: "#61DAFB" },
                    { name: "Redux", icon: <SiRedux />, color: "#764ABC" },
                    { name: "Mobx", icon: <SiMobx />, color: "#FF9955" },
                    { name: "RxJS", icon: <FaCode />, color: "#B7178C" },
                    { name: "Redux Thunk", icon: <SiRedux />, color: "#764ABC" },
                ]
            },
            {
                title: "Flutter",
                techs: [
                    { name: "Flutter", icon: <SiFlutter />, color: "#02569B" },
                    { name: "Bloc", icon: <FaCube />, color: "#000000" },
                    { name: "Dart", icon: <SiDart />, color: "#0175C2" },
                    { name: "MVVM", icon: <MdArchitecture />, color: "#4BC51D" },
                    { name: "Rx Dart", icon: <SiDart />, color: "#0175C2" },
                ]
            },
            {
                title: "Other Frameworks",
                techs: [
                    { name: "Ionic", icon: <SiIonic />, color: "#3880FF" },
                    { name: "Xamarin", icon: <TbBrandXamarin />, color: "#3498DB" },
                    { name: "Cordova", icon: <SiApachecordova />, color: "#E8E8E8" },
                ]
            }
        ]
    },
    {
        id: "games",
        label: "Games",
        sections: [
            {
                title: "Engines & Languages",
                techs: [
                    { name: "Unity", icon: <FaUnity />, color: "#000000" },
                    { name: "Unreal", icon: <SiUnrealengine />, color: "#0E1128" },
                    { name: "Godot", icon: <SiGodotengine />, color: "#478CBF" },
                    { name: "CryEngine", icon: <SiCryengine />, color: "#000000" },
                    { name: "C++", icon: <SiCplusplus />, color: "#00599C" },
                    { name: "C#", icon: <TbBrandCSharp />, color: "#239120" },
                ]
            }
        ]
    },
    {
        id: "database",
        label: "Database",
        sections: [
            {
                title: "SQL",
                techs: [
                    { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791" },
                    { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
                    { name: "SQLite", icon: <SiSqlite />, color: "#003B57" },
                    { name: "MariaDB", icon: <SiMariadb />, color: "#003545" },
                    { name: "Oracle", icon: <SiOracle />, color: "#F80000" },
                ]
            },
            {
                title: "NoSQL",
                techs: [
                    { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
                    { name: "Redis", icon: <SiRedis />, color: "#DC382D" },
                    { name: "Firebase", icon: <SiFirebase />, color: "#FFCA28" },
                    { name: "DynamoDB", icon: <SiAmazondynamodb />, color: "#4053D6" },
                    { name: "Cassandra", icon: <SiApachecassandra />, color: "#1287B1" },
                    { name: "DynamoDB", icon: <SiAmazondynamodb />, color: "#4053D6" },
                    { name: "Cassandra", icon: <SiApachecassandra />, color: "#1287B1" },
                ]
            },
        ]
    },
    {
        id: "cloud",
        label: "Cloud & DevOps",
        sections: [
            {
                title: "Cloud Providers",
                techs: [
                    { name: "AWS", icon: <FaAws />, color: "#FF9900" },
                    { name: "Google Cloud", icon: <SiGooglecloud />, color: "#4285F4" },
                    { name: "Azure", icon: <VscAzureDevops />, color: "#0078D4" },
                    { name: "DigitalOcean", icon: <SiDigitalocean />, color: "#0080FF" },
                    { name: "Vercel", icon: <SiVercel />, color: "#000000" },
                    { name: "Netlify", icon: <SiNetlify />, color: "#00C7B7" },
                    { name: "Heroku", icon: <SiHeroku />, color: "#430098" },
                ]
            },
            {
                title: "DevOps & CI/CD",
                techs: [
                    { name: "Docker", icon: <FaDocker />, color: "#2496ED" },
                    { name: "Kubernetes", icon: <SiKubernetes />, color: "#326CE5" },
                    { name: "Jenkins", icon: <SiJenkins />, color: "#D24939" },
                    { name: "GitLab CI", icon: <SiGitlab />, color: "#FC6D26" },
                    { name: "CircleCI", icon: <SiCircleci />, color: "#343434" },
                    { name: "Travis CI", icon: <SiTravisci />, color: "#3EAAAF" },
                    { name: "Ansible", icon: <SiAnsible />, color: "#EE0000" },
                    { name: "Terraform", icon: <SiTerraform />, color: "#7B42BC" },
                    { name: "Prometheus", icon: <SiPrometheus />, color: "#E6522C" },
                    { name: "Grafana", icon: <SiGrafana />, color: "#F46800" },
                    { name: "Nginx", icon: <SiNginx />, color: "#009639" },
                ]
            }
        ]
    }
];