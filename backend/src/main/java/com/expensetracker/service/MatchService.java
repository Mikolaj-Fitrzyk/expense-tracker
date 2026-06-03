package com.expensetracker.service;

import com.expensetracker.controller.exceptions.NotFoundException;
import com.expensetracker.repository.MatchRepository;
import com.expensetracker.repository.model.TransactionMatch;
import com.expensetracker.repository.model.UserAccount;
import com.expensetracker.service.model.ClosestMatch;
import com.expensetracker.service.model.MatchSummary;
import me.xdrop.fuzzywuzzy.FuzzySearch;
import me.xdrop.fuzzywuzzy.algorithms.TokenSet;
import me.xdrop.fuzzywuzzy.algorithms.TokenSort;
import me.xdrop.fuzzywuzzy.algorithms.WeightedRatio;
import me.xdrop.fuzzywuzzy.ratios.PartialRatio;
import me.xdrop.fuzzywuzzy.ratios.SimpleRatio;
import org.jetbrains.annotations.NotNull;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MatchService {

    private final MatchRepository matchRepository;

    public MatchService(MatchRepository matchRepository) {
        this.matchRepository = matchRepository;
    }

    public TransactionMatch findById(@NotNull Integer id) {
        var oMatch = matchRepository.findById(id);
        if (oMatch.isEmpty()) {
            System.out.println("not found");
            throw new NotFoundException(id);
        }

        return oMatch.get();
    }

    public List<TransactionMatch> findByUserId(@NotNull UserAccount user) {
        return matchRepository.findByUserId(user.getId());
    }

    public Optional<ClosestMatch> findClosestMatchFor(@NotNull UserAccount user, String matchKey) {
        // fetch all matches for the user
        var userMatches = matchRepository.findSummariesByUserId(user.getId());
        var matchStrings = userMatches.stream().map(MatchSummary::words).toList();
        // user matcher to get the closest match
        var simple = FuzzySearch.extractSorted(matchKey, matchStrings, new SimpleRatio());
        var partial = FuzzySearch.extractSorted(matchKey, matchStrings, new PartialRatio());
        var tokenSort = FuzzySearch.extractSorted(matchKey, matchStrings, new TokenSort());
        var tokenSet = FuzzySearch.extractSorted(matchKey, matchStrings, new TokenSet());
        var weighted = FuzzySearch.extractSorted(matchKey, matchStrings, new WeightedRatio());
        // return closest match if it exists
        if (weighted.isEmpty()) {
            return Optional.empty();
        }

        var best = weighted.getFirst();
        var closestMatch = matchRepository.findById(userMatches.get(best.getIndex()).id()).get();

        return Optional.of(new ClosestMatch(closestMatch, best.getScore()));
    }

    public TransactionMatch getOrCreate(Integer userId, Integer categoryId, String words) {
        var existing = matchRepository.findByUserIdAndCategoryIdAndWords(userId, categoryId, words);

        return existing.orElseGet(() -> matchRepository.save(TransactionMatch.newForSaving(userId, categoryId, words)));
    }

    public List<TransactionMatch> createMany(List<TransactionMatch> matches) {
        return matchRepository.saveAll(matches);
    }
}
