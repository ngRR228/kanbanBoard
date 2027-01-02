import { useContext, useEffect, useRef, useState } from "react";
import type { State } from "../Shared/Types/ReducerStateType";
import { BoardContext } from "../Shared/Context/BoardContext/BoardContext";
import type { TagType } from "../Shared/Types/TagType";
import styles from "./SearchComponent.module.css";
import { useSearchParams } from "react-router";
type SearchComponentProps = {
  searchQuery: string;
  state: State;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  selectedTags: TagType[];
  setSelectedTags: React.Dispatch<React.SetStateAction<TagType[]>>;
};

export default function SearchComponent({
  searchQuery,
  state,
  setSearchQuery,
  selectedTags,
  setSelectedTags,
}: SearchComponentProps) {
  const [isAddingNewTag, setIsAddingNewTag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const context = useContext(BoardContext);
  if (!context) return null;
  const { dispatch } = context;

  const inputFocus = (event: KeyboardEvent) => {
    if (event.target instanceof HTMLInputElement) {
      return;
    }
    if (event.key === "/") {
      event.preventDefault();
      setSearchQuery("");
      inputRef.current?.focus();
    }
  };
  useEffect(() => {
    window.addEventListener("keydown", inputFocus);

    return () => window.removeEventListener("keydown", inputFocus);
  }, []);

  const tagIdsArray =
    selectedTags.length > 0 ? selectedTags.map((tag) => tag.tagId) : [];
  const [searchParams, setSearchParams] = useSearchParams();
  useEffect(() => {
    setSearchParams({ tags: JSON.stringify(selectedTags) });
  }, [searchParams, selectedTags]);

  const tagQuery = searchParams.get("tags");
  //console.log(tagQuery);

  useEffect(() => {
    if (typeof tagQuery === "string")
      selectedTags.length > 0 ? setSelectedTags(JSON.parse(tagQuery)) : [];
  }, []);

  //console.log(selectedTags);

  const queryTagsIds =
    selectedTags.length > 0 && typeof tagQuery === "string"
      ? JSON.parse(tagQuery).filter((t: TagType) => t.tagId)
      : [];
  // useEffect(() => {
  //   localStorage.setItem("tags", JSON.parse(queryTagsIds));
  // }, []);
  if (!state.tagIds || !state.tags) return null;

  console.log("queryTagsIds", queryTagsIds);

  return (
    <div className="">
      <input
        ref={inputRef}
        type="text"
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
        }}
      />
      <button
        onClick={() => {
          !isAddingNewTag ? setIsAddingNewTag(true) : setIsAddingNewTag(false);
        }}
      >
        add new tag
      </button>
      {isAddingNewTag && (
        <input
          type="text"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              dispatch({ type: "add_tag", payload: e.currentTarget.value });
            }
          }}
        />
      )}

      <ul>
        {state.tagIds
          .filter((t: number) => {
            return queryTagsIds.map((ti: TagType) => {
              return state.tags[t].tagTitle.includes(ti.tagTitle);
            });
          })
          .map((tagId) => (
            <div key={tagId} className="flex gap-4 p-2 ">
              <div className="border flex row">
                <button
                  className={`${styles.buttonTag} ${
                    tagIdsArray.includes(tagId)
                      ? styles.buttonActive
                      : styles.buttonInactive
                  }`}
                  onClick={() => {
                    if (tagIdsArray.includes(tagId)) {
                      //   setButtonSelected(false);
                      setSelectedTags((prev) =>
                        prev.filter(
                          (selectedTag) =>
                            selectedTag.tagId !== state.tags[tagId].tagId,
                        ),
                      );
                    } else {
                      //setButtonSelected(true),
                      setSelectedTags((prev) => [...prev, state.tags[tagId]]);
                    }
                  }}
                >
                  {state.tags[tagId].tagTitle}
                </button>
                <li>{state.tags[tagId].tagId}</li>
                <button
                  onClick={() =>
                    dispatch({ type: "delete_tag", payload: tagId })
                  }
                >
                  delete tag
                </button>
              </div>
            </div>
          ))}
      </ul>
    </div>
  );
}
