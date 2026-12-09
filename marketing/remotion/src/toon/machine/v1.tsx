import { SCENES, zetPhoxy, zetZinnen } from '../Postduif';

/** Setting type "v1": een scene uit de oorspronkelijke duivenvideo (Postduif.tsx), tekent zijn eigen decor en cast. Zie README. */
export const V1_SCENES = Object.keys(SCENES);
export const V1Scene = ({ naam, opties, timing }: { naam: string; opties?: Record<string, any>; timing: any[] }) => {
  const Scene = SCENES[naam];
  if (!Scene) throw new Error(`onbekende v1-scene: ${naam}`);
  if (timing?.length) zetZinnen(timing);
  zetPhoxy(!!opties?.phoxy);
  return <>{Scene(opties ?? {})}</>;
};
