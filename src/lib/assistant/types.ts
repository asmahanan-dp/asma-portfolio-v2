export type AssistantLink = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  placeholder?: boolean;
};

export type AssistantReply = {
  text: string;
  links?: AssistantLink[];
  chips?: string[];
  scrollTo?: string;
  action?: "appointment";
};

export type AssistantContext = {
  lastIntent?: string;
};

export interface AssistantProvider {
  respond(message: string, context: AssistantContext): Promise<AssistantReply>;
}
