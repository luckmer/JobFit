"use client";

import { Button } from "@components/Buttons/Button";
import { Dropdown } from "@components/Dropdown";
import { Typography } from "@components/Typography";
import type {
  OpencodeActiveModelResponse,
  OpencodeModelsResponse,
} from "@interfaces/opencode/types";
import { type FC, useCallback, useMemo } from "react";

export type IProps = {
  models: OpencodeModelsResponse[];
  activeModel: OpencodeActiveModelResponse;
  onSelectModel: (
    model: OpencodeModelsResponse,
    reasoningEffort?: string | null,
  ) => void;
  onResetPreferences: () => void;
};

const Setting: FC<IProps> = ({
  models,
  activeModel,
  onSelectModel,
  onResetPreferences,
}) => {
  const modelsName = useMemo(() => models.map((model) => model.name), [models]);

  const modelNameToModels = useMemo(
    () =>
      models.reduce<Record<string, OpencodeModelsResponse>>((acc, model) => {
        acc[model.name] = model;
        return acc;
      }, {}),
    [models],
  );

  const modelIdToModels = useMemo(
    () =>
      models.reduce<Record<string, OpencodeModelsResponse>>((acc, model) => {
        acc[model.id] = model;
        return acc;
      }, {}),
    [models],
  );

  const model = useMemo(
    () => modelIdToModels[activeModel.model_id],
    [activeModel.model_id, modelIdToModels],
  );

  const reasoningEfforts = useMemo(
    () => model?.reasoningEfforts ?? [],
    [model],
  );

  const handleSelectModel = useCallback(
    (option: string) => {
      const data = modelNameToModels[option];
      if (!data) return;

      const currentEffort = activeModel.reasoning_effort;
      const reasoningEffort =
        currentEffort && data.reasoningEfforts.includes(currentEffort)
          ? currentEffort
          : null;

      onSelectModel(data, reasoningEffort);
    },
    [activeModel.reasoning_effort, modelNameToModels, onSelectModel],
  );

  const handleSelectReasoningEffort = useCallback(
    (reasoningEffort: string) => {
      if (!model) return;
      onSelectModel(model, reasoningEffort);
    },
    [model, onSelectModel],
  );

  return (
    <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
      <section className="flex shrink-0 flex-wrap items-end justify-between gap-4 border-b border-border px-6 py-5">
        <div>
          <Typography text="h3" medium class="leading-6.75!">
            Settings
          </Typography>
        </div>
      </section>
      <section className="min-h-0 w-full max-w-5xl flex-1 divide-y divide-border/60 overflow-y-auto p-6">
        <div className="grid gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_280px] sm:items-center">
          <div>
            <Typography>Preferred model</Typography>
            <Typography text="small" color="mutedForeground" class="mt-1">
              Model for analyses.
            </Typography>
          </div>
          <Dropdown
            data={modelsName}
            placeholder="Select model"
            onSelect={handleSelectModel}
            activeElement={model?.name}
          />
        </div>
        <div className="grid gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_280px] sm:items-center">
          <div>
            <Typography>Reasoning strength</Typography>
            <Typography text="small" color="mutedForeground" class="mt-1">
              Lighter reasoning. Higher effort may take longer.
            </Typography>
          </div>
          <Dropdown
            data={reasoningEfforts}
            placeholder={
              reasoningEfforts.length
                ? "Select reasoning effort"
                : "Not supported"
            }
            onSelect={handleSelectReasoningEffort}
            activeElement={activeModel.reasoning_effort ?? undefined}
          />
        </div>
        <div className="grid gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div>
            <Typography>Reset preferences</Typography>
            <Typography text="small" color="mutedForeground" class="mt-1">
              Restore the default model and balanced strength. Workspace records
              stay unchanged.
            </Typography>
          </div>
          <Button
            variant="ghost"
            type="button"
            onClick={onResetPreferences}
            className="w-full justify-center text-muted-foreground hover:text-white sm:w-auto sm:justify-start"
          >
            Reset preferences
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Setting;
