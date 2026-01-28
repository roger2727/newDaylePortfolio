type VideoProps = {
  src: string;
};

export function Video({ src }: VideoProps) {
  return (
    <video 
      className="w-screen h-screen object-cover" 
        autoPlay
      preload="none"
        muted
    
       
    >
      <source src={src} />
      <track
        src="/path/to/captions.vtt"
        kind="subtitles"
        srcLang="en"
        label="English"
      />
      Your browser does not support the video tag.
    </video>
  )
}