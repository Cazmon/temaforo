import { computed } from "@ember/object";
import { apiInitializer } from "discourse/lib/api";

// El perfil de usuario siempre expandido, con su imagen arriba, en todas las pestañas
// y también en el perfil propio (Discourse lo pliega fuera de «Resumen»).
// Si el usuario ha ocultado su perfil, se sigue respetando.
export default apiInitializer((api) => {
  api.modifyClass(
    "controller:user",
    (Superclass) =>
      class extends Superclass {
        @computed("model.profile_hidden")
        get collapsedInfo() {
          return !!this.model?.profile_hidden;
        }
      }
  );
});
