import { useMemo, useState } from 'react'
import './Background.css'
import SignUp from '../pages/SignUp.jsx'
import LoggedIn from '../pages/LoggedIn.jsx'

const svgs = Object.values(import.meta.glob("../icons/*.svg", { query: '?url', eager: true }))

export default function Background() {
    const [pageid, setPage] = useState(0)
    const page = [<SignUp setPage={setPage} />, <LoggedIn setPage={setPage} />][pageid]

    const icons = useMemo(() => {
        const icons = []
        const placements = []
        for (let i = 0; i < 200; i++) {
            const top = Math.random() * 100
            const left = Math.random() * 180
            const width = Math.random() * 50 + 50
            const rotation = Math.random() * 360
            if (placements.some(p => Math.abs(p.top - top) < 10 && Math.abs(p.left - left) < 10)) continue
            placements.push({ top, left })
            const src = svgs[i % svgs.length].default
            icons.push(<div key={i} className={`c${i % 4 + 1}`} style={{ position: 'absolute', top: `${top}vh`, left: `${left}vh`, width: `${width}px`, aspectRatio: '1 / 1', transform: `rotate(${rotation}deg)`, mask: `url("${src}") no-repeat center / contain` }} />)
        }
        return icons
    }, [])

    let backgroundStyle = { position: 'fixed', inset: 0, zIndex: -1 }

    return (
        <>
            <div className="background" style={backgroundStyle}>
                {icons}
            </div>
            <div style={{ border: '1px solid', borderRadius: '1rem', padding: '2rem', textAlign: 'center', background: '#FFFFFFAA' }}>
                {page}
            </div >
        </>
    )
}
