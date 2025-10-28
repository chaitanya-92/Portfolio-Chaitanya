import { useSelector, useDispatch } from "react-redux";
import { Eye, EyeOff } from "lucide-react";
import { toggleEye } from "../../Redux/slices/eyeSlice";

export default function EyeToggleButton() {
  const eyesVisible = useSelector((state) => state.eye.visible);
  const dispatch = useDispatch();

  return (
    <button
      onClick={() => dispatch(toggleEye())}
      className="flex items-center gap-2 px-3 py-1 rounded transition"
      title={eyesVisible ? "Hide Eyes" : "Show Eyes"}
    >
      {eyesVisible ? <Eye size={20} /> : <EyeOff size={20} />}
    </button>
  );
}
