"use client";
import { useResponsesSection } from "@/hooks/responses/useResponsesSection";
import { ResponsesSearchBar } from "./responses-search-bar";
import { ResponseFormSheet } from "./response-form-sheet";
import { ResponsesAreaSelectors } from "./responses-area-selectors";
import { ResponsesCardContainer } from "./responses-cards-container";
import { ResponsesFiltered } from "./reponses-filtered";
import { ResponseCard } from "./response-card";
import { CleanFilters } from "./response-clean-filters";
import { useResponsesFetch } from "@/hooks/responses/useReponsesFetch";
import { Loader } from "@/components/Loader";

export const ResponsesSection = () => {
  const {
    searchTerm,
    handleSearchTerm,
    upperMenu,
    setUpperMenu,
    handleTagClick,
    responses,
    isFetchingResponses,
    isSearching,
    debouncedSearchTerm,
  } = useResponsesFetch();

  const {
    openSheet,
    setOpenSheet,
    handleReset,
    isEditing,
    handleFormSubmit,
    formDefaultData,
    setFormDefaultData,
    handleViewDialog,
    openDialog,
    selectedResponse,
    setOpenDialog,
    handleEditRespuesta,
    handleDeleteRespuesta,
    isLoadingSendForm,
    handleCopyText,
  } = useResponsesSection();

  return (
    <div className="pb-10">
      {isFetchingResponses && responses.length === 0 && <Loader />}
      <div className="mb-6">
        <ResponsesSearchBar
          searchTerm={searchTerm}
          handleSearchTerm={handleSearchTerm}
        />
        <div className="mt-2 text-sm text-uzu-gris">
        <ResponseFormSheet
          formDefaultData={formDefaultData}
          handleFormSubmit={handleFormSubmit}
          handleReset={handleReset}
          isEditing={isEditing}
          openSheet={openSheet}
          setFormDefaultData={setFormDefaultData}
          setOpenSheet={setOpenSheet}
          isLoadingSendForm={isLoadingSendForm}
        />
        </div>
      </div>
      <div>
        <ResponsesAreaSelectors
          debouncedText={searchTerm}
          handleTagClick={handleTagClick}
        />
        <ResponsesCardContainer
          setUpperMenu={setUpperMenu}
          handleTagClick={handleTagClick}
          upperMenu={upperMenu}
        />
        <ResponsesFiltered
          handleViewDialog={handleViewDialog}
          responses={responses}
          handleTagClick={handleTagClick}
          handleCopyText={handleCopyText}
          upperMenu={upperMenu}
          isSearching={isSearching}
          isFetchingResponses={isFetchingResponses}
        />
      </div>
      <ResponseCard
        handleCopyText={handleCopyText}
        handleTagClick={handleTagClick}
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        selectedResponse={selectedResponse}
        handleDeleteRespuesta={handleDeleteRespuesta}
        handleEditRespuesta={handleEditRespuesta}
      />
      <CleanFilters
        searchTerm={searchTerm}
        debounceSearchTerm={debouncedSearchTerm}
        responses={responses}
        handleSearchTerm={handleSearchTerm}
      />
    </div>
  );
};
