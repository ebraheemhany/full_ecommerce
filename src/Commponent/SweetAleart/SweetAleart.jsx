import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

export const SweetAleart = async ({title, OK , Cancel,icon}) => {

    const result = await MySwal.fire({
    title: title,
    text: "",
    icon: icon,
    showCancelButton: true,
    confirmButtonText: OK,
    cancelButtonText: Cancel,
    confirmButtonColor: "#0445AF",
    cancelButtonColor: "#AA0601",
  })
  return result.isConfirmed;
  
}

