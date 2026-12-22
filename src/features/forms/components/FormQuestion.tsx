import { Box, FormControlLabel, Radio, RadioGroup } from "@mui/material";

import { CheckboxField } from "../../../common-components/forms/CheckboxField";
import { TextFields } from "../../../common-components/forms/TextFields";
import { formsStyles as styles } from "../forms.styles";
import type { Question } from "../forms.types";

interface FormQuestionProps {
  question: Question;
  value: string | boolean | undefined;
  onChange: (value: string | boolean) => void;
}

export function FormQuestion({ question, value, onChange }: FormQuestionProps) {
  const { id, type, label, options, placeholder, required } = question;
  const mark = required && (
    <Box component="span" sx={styles.required} aria-hidden="true">
      {" *"}
    </Box>
  );

  if (type === "checkbox") {
    return (
      <CheckboxField
        label={
          <>
            {label}
            {mark}
          </>
        }
        checked={Boolean(value)}
        onChange={onChange}
        sx={styles.choice}
      />
    );
  }

  if (type === "radio") {
    return (
      <Box component="fieldset" sx={{ border: 0, m: 0, p: 0 }}>
        <Box component="legend" sx={styles.choiceLabel}>
          {label}
          {mark}
        </Box>
        <RadioGroup
          row
          name={id}
          value={String(value ?? "")}
          onChange={(event) => onChange(event.target.value)}
        >
          {options?.map((option) => (
            <FormControlLabel
              key={option}
              value={option}
              label={option}
              control={<Radio size="small" />}
              sx={styles.choice}
            />
          ))}
        </RadioGroup>
      </Box>
    );
  }

  return (
    <Box>
      <Box component="label" htmlFor={id} sx={styles.fieldLabel}>
        {label}
        {mark}
      </Box>
      <TextFields
        id={id}
        size="small"
        multiline={type === "textarea"}
        minRows={type === "textarea" ? 3 : undefined}
        placeholder={placeholder}
        value={String(value ?? "")}
        onChange={(event) => onChange(event.target.value)}
        sx={{ ...styles.input, mt: 0.5 }}
      />
    </Box>
  );
}
