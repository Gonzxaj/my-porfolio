// The main lights come in the .glb (LIGHT_SUN, LIGHT_DESK_LAMP, LIGHT_PENDANT).
// glTF does not export Blender's world ambient light: replaced with a hemisphere light.
export default function Lights() {
  return <hemisphereLight args={['#dfe8ff', '#3b2a1e', 0.9]} />
}
