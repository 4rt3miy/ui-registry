import type { ComponentType } from "react";
import ButtonPreview from "./ButtonPreview";
import CardPreview from "./CardPreview";
import CheckboxPreview from "./CheckboxPreview";
import FormPreview from "./FormPreview";
import InputPreview from "./InputPreview";
import InputOtpPreview from "./InputOtpPreview";
import PlaceholderPreview from "./PlaceholderPreview";
import RadioGroupPreview from "./RadioGroupPreview";
import SelectPreview from "./SelectPreview";
import SliderPreview from "./SliderPreview";
import SwitchPreview from "./SwitchPreview";
import TabsPreview from "./TabsPreview";
import TextareaPreview from "./TextareaPreview";

export const previewRegistry: Record<string, ComponentType> = {
  ButtonPreview,
  InputPreview,
  InputOtpPreview,
  CardPreview,
  CheckboxPreview,
  FormPreview,
  PlaceholderPreview,
  RadioGroupPreview,
  SelectPreview,
  SliderPreview,
  SwitchPreview,
  TabsPreview,
  TextareaPreview,
};
