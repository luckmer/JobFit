"use client";

import type { OpencodeModelsResponse } from "@interfaces/opencode/types";
import Settings from "@pages/Settings";
import { defaultActiveModel, opencodeActions } from "@store/reducers/opencode";
import { opencodeSelector } from "@store/selectors/opencode";
import { useDispatch, useSelector } from "react-redux";

const SettingsRoot = () => {
  const models = useSelector(opencodeSelector.models);
  const activeModel = useSelector(opencodeSelector.activeModel);
  const dispatch = useDispatch();

  const onSelectModel = (
    newModel: OpencodeModelsResponse,
    reasoningEffort: string | null = activeModel.reasoning_effort ?? null,
  ) => {
    dispatch(
      opencodeActions.setModel({ newModel, activeModel, reasoningEffort }),
    );
  };

  const onResetPreferences = () => {
    const defaultModel = models.find(
      (model) => model.id === defaultActiveModel.model_id,
    );
    if (!defaultModel) return;

    dispatch(
      opencodeActions.setModel({
        newModel: defaultModel,
        activeModel,
        reasoningEffort: null,
      }),
    );
  };

  return (
    <Settings
      models={models}
      activeModel={activeModel}
      onSelectModel={onSelectModel}
      onResetPreferences={onResetPreferences}
    />
  );
};

export default SettingsRoot;
