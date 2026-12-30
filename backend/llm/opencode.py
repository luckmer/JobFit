from llm import LLMClient, get_llm_client
from llm.auth import ServerAuth
from llm.errors import LLMClientError, LLMModelError

from .schemas import ModelsResponse, SessionResponse
from .server import LLMServer, get_llm_server


class Opencode:
    def __init__(self) -> None:
        self.model = "opencode/deepseek-v4.1-flash-free"
        self.reasoning_effort: str | None = None
        self._server: LLMServer | None = None
        self._client: LLMClient | None = None

    def start(self) -> None:
        if self._client is not None:
            return

        auth = ServerAuth.from_env()
        server = get_llm_server(auth)

        url = server.url
        if url is None:
            server.stop()
            raise RuntimeError("Opencode server started but did not provide a URL")

        self._server = server
        self._client = get_llm_client(url, auth)

    def close(self) -> None:
        if self._server is not None:
            self._server.stop()
            self._server = self._client = None

    def insert_model(
        self, model: str, reasoning_effort: str | None = None
    ) -> None:
        self.model = model
        self.reasoning_effort = reasoning_effort

    def resolve_model(self, model: str) -> dict[str, str]:
        provider, id = model.split("/", 1)

        if provider and id is not None:
            return {"providerID": provider, "id": id}

        raise LLMModelError(provider, id)

    def create_model(self, id: str, provider: str) -> str:
        return f"{provider}/{id}"

    async def create_session(self) -> SessionResponse:
        if self._client is None:
            raise LLMClientError

        model = self.resolve_model(self.model)
        session = await self._client.create_client_session(
            model, variant=self.reasoning_effort
        )

        return session

    async def get_models(self) -> ModelsResponse:
        if self._client is None:
            raise LLMClientError

        return await self._client.list_models()

    async def interrupt(self, session: str) -> bool:
        if self._client is None:
            raise LLMClientError

        return await self._client.interrupt(session)

    async def prompt(self, text: str) -> str:
        if self._client is None:
            raise LLMClientError

        session = await self.create_session()
        session_ID = session.data.id

        prompt = await self._client.post_client_prompt(session_ID, text)
        return await self._client.wait_for_reply(session_ID, prompt)


opencode = Opencode()


def get_opencode() -> Opencode:
    return opencode
