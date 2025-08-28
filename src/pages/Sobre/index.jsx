import styles from './Sobre.module.css'
import avatar from './Images/avatar.png'
import html from './Images/icon-html.png'
import css from './Images/icon-css.png'
import js from './Images/icon-js.png'
import react from './Images/icon-react.png'
import node from './Images/icon-node.png'
import sql from './Images/icon-sql.png'

function Sobre() {
    return (
        <section className={styles.sobre}>

            <div className={styles.bio}>
                <img src={avatar} alt="Avatar" className={styles.avatar}/>
                <div className={styles.textos}>
                    <h2>Sobre</h2>

                    <p>Sou <span> Joao vitor </span> <br/>
                    <strong>Dev Full Stack</strong></p>

                    <p>Trabalho com desenvolvimento web.</p>

                    <p>Transformo ideias em realidade digital.</p>

                    <p>Especialidade em criação de aplicações dinamicas e intuitivas.</p> <br/>
                </div>
            </div>

            <div className={styles.techs}>
                <h3>techs</h3>
                <div className={styles.icones}>
                    <img src={html} alt="Icone do Html" />
                    <img src={css} alt="Icone do css" />
                    <img src={js} alt="Icone do js" />
                    <img src={react} alt="Icone do react" />
                    <img src={node} alt="Icone do node" />
                    <img src={sql} alt="Icone do sql" />
                </div>
            </div>
        </section>
    )
}

export default Sobre
