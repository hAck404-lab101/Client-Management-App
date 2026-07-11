export type FieldType = "short_text" | "long_text" | "email" | "phone" | "number" | "dropdown" | "radio" | "checkboxes"

export type Operator = "equals" | "not_equals" | "contains"

export interface FormFieldCondition {
  dependentFieldId: string
  operator: Operator
  value: string
}

export interface FormField {
  id: string
  type: FieldType
  label: string
  required: boolean
  placeholder?: string
  options?: string[]
  condition?: FormFieldCondition
}

export interface FormSchema {
  title: string
  description?: string
  fields: FormField[]
}
