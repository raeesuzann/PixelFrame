// import { useCallback, useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "../utils/axios";

// function View() {
//   const { id } = useParams();

//   const [template, setTemplate] = useState("");

//   const getTemplate = useCallback(async () => {
//     if (id) {
//       const res = await axios.get(`/dynamic-form/html/${id}`);

//       setTemplate(res.data);
//     }
//   }, [id]);

//   useEffect(() => {
//     getTemplate();
//   }, [getTemplate]);

//   return (
//     <div
//       style={{ display: "flex", justifyContent: "center" }}
//       dangerouslySetInnerHTML={{ __html: template }}
//     />
//   );
// }

// export default View;
