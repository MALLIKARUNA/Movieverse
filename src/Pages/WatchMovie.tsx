import { useParams } from "react-router-dom"

const WatchMovie = () => {
    const { name } = useParams()

    const videos: Record<string, string> = {
        "KD": "/videos/kd.mp4",
        "Kantara": "/videos/kantara.mp4",
        "K G F 1": "/videos/kgf1.mp4",
        "K G F 2": "/videos/kgf2.mp4",
        "RRR": "/videos/rrr.mp4",
    }

    const videoSrc = name ? (videos[name] || "/videos/sample.mp4") : undefined

    return (
        <div className="p-5">
            <h1 className="text-2xl font-bold text-center mb-5">
                Watch {name}
            </h1>

            {videoSrc ? (
                <video
                    controls
                    className="w-full max-w-4xl mx-auto rounded-lg"
                >
                    <source
                        src={videoSrc}
                        type="video/mp4"
                    />
                    Your browser does not support video playback.
                </video>
            ) : (
                <p className="text-center text-red-500 font-bold">
                    Video not found
                </p>
            )}
        </div>
    )
}

export default WatchMovie