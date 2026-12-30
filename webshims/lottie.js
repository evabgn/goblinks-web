import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { View } from "react-native";
import lottie from "lottie-web/build/player/lottie_light";
export default forwardRef(function LottieView({ source, autoPlay, loop = true, style, onAnimationFinish }, ref) {
  const el = useRef(null);
  const anim = useRef(null);
  useEffect(() => {
    const src = typeof source === "string" ? source : source?.uri;
    const a = lottie.loadAnimation({ container: el.current, renderer: "svg", loop, autoplay: !!autoPlay,
      ...(src ? { path: src } : { animationData: JSON.parse(JSON.stringify(source?.default ?? source)) }) });
    anim.current = a;
    return () => a.destroy();
  }, []);
  useImperativeHandle(ref, () => ({
    play: () => anim.current?.play(),
    pause: () => anim.current?.pause(),
    reset: () => anim.current?.goToAndStop(0, true),
  }));
  return <View style={style} pointerEvents="none"><div ref={el} style={{ width: "100%", height: "100%" }} /></View>;
});
